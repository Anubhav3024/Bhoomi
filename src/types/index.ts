// Theme types
export type Theme = "light" | "dark";

// User role types
export type UserRole = "farmer" | "consumer";

// Common prop types
export interface ThemeProps {
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
}

export interface HeaderProps {
  showAboutUs?: boolean;
  showHome?: boolean;
  onAboutUs?: () => void;
  onHome?: () => void;
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
}
