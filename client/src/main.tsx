import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Performance optimization: Pre-warm the React root
const rootElement = document.getElementById("root")!;

// Add instant loading spinner while React initializes
rootElement.innerHTML = `
  <div style="
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: #0a0a0a;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  ">
    <div style="
      width: 32px;
      height: 32px;
      border: 3px solid #333;
      border-top: 3px solid #6366f1;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    "></div>
    <style>
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    </style>
  </div>
`;

// Auto-hide scrollbar: add .is-scrolling class while user scrolls
let scrollTimer: ReturnType<typeof setTimeout>;
window.addEventListener("scroll", () => {
  document.documentElement.classList.add("is-scrolling");
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    document.documentElement.classList.remove("is-scrolling");
  }, 1200);
}, { passive: true });

// Initialize React app with performance optimization
const root = createRoot(rootElement);

// Use concurrent features for better performance
root.render(<App />);
