/* Entry point: mounts the app in the page.
   mount: Waiting one frame lets the HTML in the first response paint before the application replaces it. A
   tab opened in the background has no frames, so it mounts at once. */
import { createApp } from "vue";
import App from "./App.vue";
import "../public/styles/global.css";
const app = createApp(App);
const mount = () => app.mount("#app");

if (document.hidden) mount();
else requestAnimationFrame(() => setTimeout(mount));
