import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({build:{target:"esnext"},worker:{format:"es"},plugins:[react()],base:'./',server:{port:5173,proxy:{'/api':'http://127.0.0.1:4317'}}});
