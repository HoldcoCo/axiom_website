import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./routes.tsx";
import "./styles/index.css";

/**
 * SSG entry: pre-renders each public route at build time and hydrates in the browser.
 * Providers live on the root layout route in routes.tsx, not here.
 */
export const createRoot = ViteReactSSG({ routes });
