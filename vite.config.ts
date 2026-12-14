import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const requiredEmailConfig = [
    'VITE_EMAILJS_SERVICE_ID',
    'VITE_EMAILJS_TEMPLATE_ID',
    'VITE_EMAILJS_PUBLIC_KEY',
  ];

  if (mode === 'production') {
    const missingEmailConfig = requiredEmailConfig.filter((name) => !env[name]?.trim());
    if (missingEmailConfig.length > 0) {
      throw new Error(`Missing EmailJS environment variables: ${missingEmailConfig.join(', ')}`);
    }
  }

  return {
    server: {
      host: "127.0.0.1",
      port: 8080,
    },
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    base: "/Portfolio",
  };
});
