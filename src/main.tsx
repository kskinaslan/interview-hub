import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);

// Register only the production worker. Development stays free from stale caches.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
    const register = () => {
        const base = new URL(import.meta.env.BASE_URL, document.baseURI);
        navigator.serviceWorker.register(new URL("sw.js", base), { scope: base.href })
            .catch(error => console.warn("Offline support could not be registered:", error));
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
}
