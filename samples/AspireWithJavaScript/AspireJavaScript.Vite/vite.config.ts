import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    return {
        plugins: [react()],
        define: {
            OTEL_EXPORTER_OTLP_ENDPOINT: JSON.stringify(env.OTEL_EXPORTER_OTLP_ENDPOINT),
            OTEL_SERVICE_NAME: JSON.stringify(env.OTEL_SERVICE_NAME),
            OTEL_EXPORTER_OTLP_HEADERS: JSON.stringify(`{"${env.OTEL_EXPORTER_OTLP_HEADERS.replace("=", '":"')}"}`),
        },
        server: {
            port: parseInt(env.VITE_PORT),
            proxy: {
                '/api': {
                    target: process.env.services__weatherapi__https__0 ||
                        process.env.services__weatherapi__http__0,
                    changeOrigin: true,
                    rewrite: (path) => path.replace(/^\/api/, ''),
                    secure: false,
                }
            }
        },
        build: {
            outDir: 'dist',
            rollupOptions: {
                input: './index.html'
            }
        }
    }
})
