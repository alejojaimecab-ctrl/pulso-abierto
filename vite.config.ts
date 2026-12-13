import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// test: las pruebas corren en jsdom, un navegador simulado (no abren uno real).
export default defineConfig({ plugins: [react()], test: { environment: 'jsdom' } });
