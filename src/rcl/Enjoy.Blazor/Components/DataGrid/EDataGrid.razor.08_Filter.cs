namespace Enjoy.Blazor.Components;

public partial class EDataGrid<TItem>
{
    string GetMemberName<TValue>(Expression<Func<TItem, TValue>> expression)
    {
        if (!_customFilterKeys.TryGetValue(expression, out string? name))
        {
            var fields = new List<string>();
            Expression? express = expression;
            while (express is LambdaExpression lambda)
            {
                express = lambda.Body;
            }

            while (express is MemberExpression member)
            {
                fields.Add(member.Member.Name);
                express = member.Expression;
            }

            if (fields.Count > 0)
            {
                fields.Reverse();
                name = string.Join(".", fields);
                _customFilterKeys.Add(expression, name);
            }
            else
            {
               throw new ArgumentException("Incorrect member expression used.");
            }
        }

        return name;
    }

    IFilterCondition<TValue?> GetFilterCondition<TValue>(string memberName, string? suffix)
    {
        var key = $"{memberName}_{suffix}";
        if (_customFilterConditions.TryGetValue(key, out var value))
        {
            return (IFilterCondition<TValue?>)value;
        }
        else
        {
            var result = new DataGridCustomFilterCondition<TValue?>()
            {
                Key = memberName,
                Logical = LogicalOperator.And,
                Comparison = ComparisonOperator.Equal
            };
            _customFilterConditions.Add(key, result);
            return result;
        }
    }

    public IFilterCondition<TValue?> Key<TValue>(string name) => GetFilterCondition<TValue>(name, null);

    public IFilterCondition<TValue?> Key<TValue>(string name, string? suffix) => GetFilterCondition<TValue>(name, suffix);

    public IFilterCondition<TValue?> Key<TValue>(Expression<Func<TItem, TValue>> expression)
    {
        var memberName = GetMemberName(expression);
        return GetFilterCondition<TValue>(memberName, null);
    }

    public IFilterCondition<TValue?> Key<TValue>(Expression<Func<TItem, TValue>> expression, string? suffix)
    {
        var memberName = GetMemberName(expression);
        return GetFilterCondition<TValue>(memberName, suffix);
    }

    EventCallback ICustomFilter<TItem>.Reset()
    {
        if (_customFilterForm is null)
        {
            return EventCallback.Empty;
        }

        return _customFilterForm.CreateEventCallback(() =>
        {
            foreach (var pair in _customFilterConditions)
            {
                pair.Value.Reset();
            }
        });
    }

    EventCallback ICustomFilter<TItem>.Apply()
    {
        if (_customFilterForm is null)
        {
            return EventCallback.Empty;
        }

        return _customFilterForm.CreateEventCallback(() => RefreshAsync(true));
    }

    EventCallback ICustomFilter<TItem>.Clear()
    {
        if (_customFilterForm is null)
        {
            return EventCallback.Empty;
        }

        return _customFilterForm.CreateEventCallback(() =>
        {
            foreach (var pair in _customFilterConditions)
            {
                pair.Value.Reset();
            }
            return RefreshAsync(true);
        });
    }

    QueryDataArgs BuildQueryDataArgs()
    {
        var hasKeywords = KeywordsFilterable && !string.IsNullOrWhiteSpace(FilterKeywords);
        var sortOrders = SortingColumns.Select(x => new SortOrder(x.GetPropertyName()!, x.GetDirection())).ToList();

        FilterCondition? dynamicFilter = null;
        List<FilterCondition> customFilters = [];
        List<FilterCondition> keywordsFilters = [];
        List<FilterCondition> rowFilters = [];
        List<FilterCondition> headerFilters = [];

        if (DynamicFilterable)
        {
            dynamicFilter = CompactDynamicFilter(RootFilterCondition);
        }

        if (FilterTemplate != null)
        {
            foreach (var pair in _customFilterConditions)
            {
                if (pair.Value.IsActive())
                {
                    customFilters.Add(pair.Value);
                }
            }
        }

        if (HeadFilterable || RowFilterable || KeywordsFilterable)
        {
            foreach (var column in DataColumns)
            {
                if (column.GetRowFilterable() && column.RowFilter.IsActive())
                {
                    rowFilters.Add(column.RowFilter.ToCondition());
                }

                if (column.GetHeadFilterable())
                {
                    var active1 = column.HeadFilter1.IsActive();
                    var active2 = column.HeadFilter2.IsActive();
                    if (active1 || active2)
                    {
                        if (active1 && !active2)
                        {
                            headerFilters.Add(column.HeadFilter1.ToCondition());
                        }
                        else if (!active1 && active2)
                        {
                            headerFilters.Add(column.HeadFilter2.ToCondition());
                        }
                        else
                        {
                            headerFilters.Add(new FilterCondition()
                            {
                                Logical = column.GetLogical(),
                                Filters = new List<FilterCondition>() 
                                {
                                    column.HeadFilter1.ToCondition(),
                                    column.HeadFilter2.ToCondition()
                                }
                            });
                        }
                    }
                }

                if (hasKeywords && column.GetKeywords() && column.IsString)
                {
                    keywordsFilters.Add(new FilterCondition()
                    {
                        Logical = LogicalOperator.Or,
                        Key = column.GetPropertyName(),
                        Comparison = ComparisonOperator.Contains,
                        CaseInsensitive = column.GetCaseInsensitive(),
                        Value = FilterKeywords,
                    });
                }
            }
        }

        return new QueryDataArgs()
        {
            Paging = Pageable,
            Skip = Skip,
            Take = PageSize,
            Logical = Logical,
            FilterKeywords = FilterKeywords,
            KeywordsFilters = keywordsFilters.Count > 0 ? keywordsFilters : null,
            RowFilters = rowFilters.Count > 0 ? rowFilters : null,
            HeaderFilters = headerFilters.Count > 0 ? headerFilters : null,
            CustomFilters = customFilters.Count > 0 ? customFilters : null,
            DynamicFilter = dynamicFilter?.Filters?.Count > 0 ? dynamicFilter : null,
            Orders = sortOrders.ToArray()
        };

        // 动态筛选可能会出现很深的单节点层，需要紧凑处理
        static FilterCondition? CompactDynamicFilter(FilterCondition filter)
        {
            if (filter.Filters is null || filter.Filters.Count == 0)
            {
                return null;
            }

            if (filter.Filters.Count == 1)
            {
                var firstNode = filter.Filters.First();
                if (firstNode.Filters?.Count > 0)
                {
                    return CompactDynamicFilter(firstNode);
                }
                else if (firstNode is DataGridFilterCondition condition)
                {
                    return condition.ToCondition();
                }
            }
            else
            {
                var group = new FilterCondition() { Logical = filter.Logical, Filters = new List<FilterCondition>() };
                foreach (var item in filter.Filters)
                {
                    if (item.Filters?.Count > 0)
                    {
                        var child = CompactDynamicFilter(item);
                        if (child is not null)
                        {
                            group.Filters.Add(child);
                        }
                    }
                    else if (item is DataGridFilterCondition condition)
                    {
                        group.Filters.Add(condition.ToCondition());
                    }
                }

                if (group.Filters.Count > 0)
                {
                    return group;
                }
            }

            return null;
        }
    }

    async Task IDataGrid.ApplyColumnFilter(IDataGridColumn column, bool clear)
    {
        if (!column.GetRowFilterable() && !column.GetHeadFilterable())
        {
            return;
        }

        if (clear)
        {
            column.RowFilter.Reset();
            column.HeadFilter1.Reset();
            column.HeadFilter2.Reset();

            await RefreshAsync(false);
        }
        else
        {
            await RefreshAsync(true);
        }
    }
}
