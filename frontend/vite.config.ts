import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { envSchema } from "./src/shared/env.ts";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // validate environment variables
  envSchema.parse(env);

  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 3000,
    },
  };
});
