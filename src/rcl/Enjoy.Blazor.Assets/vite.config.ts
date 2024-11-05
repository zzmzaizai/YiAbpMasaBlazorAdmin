import viteCompression from 'vite-plugin-compression'

export default () => {
    return {
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern-compiler'
                }
            }
        },
        plugins: [viteCompression({
            algorithm: 'gzip',
            ext: 'gzip'
        }), viteCompression({
            algorithm: 'brotliCompress',
            ext: 'br'
        })],
        build: {
            lib: {
                entry: {
                    'Enjoy.Blazor.lib.module': 'src/index.ts'
                },
                formats: ['es']
            },
            sourcemap: false,
            rollupOptions: {
                output: {
                    assetFileNames: "all.[ext]",
                }
            },
            outDir: '../Enjoy.Blazor/wwwroot'
        }
    }
}