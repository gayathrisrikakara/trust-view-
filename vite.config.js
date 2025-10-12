// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'
// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(),
//      tailwindcss(),
//   ],
// }
// )
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'), // for "@/..." imports
    },
  },
  plugins: [
    react(),
    // Tailwind plugin is usually configured via PostCSS, so you can remove tailwindcss() here
  ],
});
