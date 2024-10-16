using Enjoy.Blazor.Generator.Extensions;
using Enjoy.Blazor.Generator.Models;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using Microsoft.CodeAnalysis.Text;
using System;
using System.Linq;
using System.Text;

namespace Enjoy.Blazor.Generator;

[Generator]
internal sealed class SetParametersSourceGenerator : ISourceGenerator
{
    public void Initialize(GeneratorInitializationContext context)
    {
        context.RegisterForSyntaxNotifications(() => new ParametersSettableSyntaxReceiver());
    }

    public void Execute(GeneratorExecutionContext context)
    {
        if (context.SyntaxReceiver is not ParametersSettableSyntaxReceiver receiver)
        {
            return;
        }

        foreach (var classDeclaration in receiver.CandidateClasses)
        {
            var semanticModel = context.Compilation.GetSemanticModel(classDeclaration.SyntaxTree);
            var sourceCode = GenerateSource(classDeclaration, semanticModel);
            context.AddSource($"{classDeclaration.Identifier.Text}.g", SourceText.From(sourceCode, Encoding.UTF8));
        }
    }

    private static string GenerateSource(ClassDeclarationSyntax classDeclaration, SemanticModel semanticModel)
    {
        var sourceCodeBuilder = new SourceCodeBuilder();

        var hasNamespace = classDeclaration.TryGetNamespace(out var namespaceValue);
        if (hasNamespace is false)
        {
            throw new Exception("No namespace");
        }

        var properties = classDeclaration
            .Members
            .OfType<PropertyDeclarationSyntax>()
            .Where(p => p.HasPublicAccessModifier() && p.HasParameterAttribute());

        var propertyInformation = properties
            .Select(p => new CustomPropertyInformation()
            {
                PropertyType = p.Type.ToString(),
                PropertyName = p.Identifier.Text,
            })
            .ToList();

        if (classDeclaration.BaseList?.Types.Count > 0)
        {
			//classDeclaration.BaseList.Types.FirstOrDefault(x=>x.)
			foreach (var baseTypeSyntax in classDeclaration.BaseList.Types)
			{
				var symbolInfo = semanticModel.GetSymbolInfo(baseTypeSyntax.Type);
				if (symbolInfo.Symbol is INamedTypeSymbol namedTypeSymbol)
				{
					if (namedTypeSymbol.TypeKind == TypeKind.Class)
					{
						var bases = namedTypeSymbol
                            .GetTypeHierarchy()
                            .Where(t => !SymbolEqualityComparer.Default.Equals(t, namedTypeSymbol));

                        var props = namedTypeSymbol
                            .GetMembers() // members of the type itself
                            .Concat(bases.SelectMany(t => t.GetMembers().Where(m => m.DeclaredAccessibility != Accessibility.Private))) // plus accessible members of any base
                            .Distinct(SymbolEqualityComparer.Default)
                            .OfType<IPropertySymbol>()
                            .Where(p => !p.IsReadOnly && p.HasParameterAttribute())
                            .ToList();

						props.ForEach(p => propertyInformation.Insert(0, new CustomPropertyInformation
                            {
                                PropertyType = p.Type.ToString(),
                                PropertyName = p.Name,
                            }));
					}
				}
			}
		}

        var captureUnmatchedValuesPropertyInformation = properties
            .Where(p => p.HasCaptureUnmatchedValuesParameterAttribute(true))
            .Select(p => new CustomPropertyInformation()
            {
                PropertyType = p.Type.ToString(),
                PropertyName = p.Identifier.Text,
            })
            .FirstOrDefault();

        var className = classDeclaration.TypeParameterList?.Parameters.Count > 0
            ? $"{classDeclaration.Identifier.Text}<{string.Join(",", classDeclaration.TypeParameterList.Parameters.Select(p => p.Identifier.Text))}>"
            : classDeclaration.Identifier.Text;


        sourceCodeBuilder
            .AddNamespace(namespaceValue)
            .AddClass(classDeclaration.Modifiers.Select(m => m.Text), className)
            .AddMethodContent(propertyInformation, captureUnmatchedValuesPropertyInformation);

        return sourceCodeBuilder.ToString();
    }
}
