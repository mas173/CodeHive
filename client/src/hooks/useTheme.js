import { useContext } from "react";
import { ThemeContext } from "../app/themeContext.js";

export function useTheme() {
  return useContext(ThemeContext);
}
