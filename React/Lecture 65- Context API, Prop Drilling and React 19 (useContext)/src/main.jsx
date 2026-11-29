import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createContext } from "react";
import { ThemeProvider } from "./context/ThemeContext.jsx";

export let UserContext = createContext(null);

let userName = "farhan";

createRoot(document.getElementById("root")).render(
  // <UserContext value={userName}>
  //   <App />
  // </UserContext>,

  // <ThemeContext value={{theme , setTheme}}>
  //   <App/>
  // </ThemeContext>

  <ThemeProvider>
    <App/>
  </ThemeProvider>
);
