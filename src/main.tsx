import ReactDOM from "react-dom/client";
import App from "./App";
import { LangProvider } from "./i18n";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <LangProvider>
    <App />
  </LangProvider>
);