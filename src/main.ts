import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { router } from "./app";

createApp(App)
  .use(router as any)
  .mount("#app");
