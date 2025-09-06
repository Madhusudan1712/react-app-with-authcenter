import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: "react.app.with.authcenter.madhusudan.space",
    port: 5002,
  },
});
