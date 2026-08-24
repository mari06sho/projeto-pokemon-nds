export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    danger: string;
  };
  spacing: {
    small: string;
    medium: string;
    large: string;
  };
  fonts: {
    family: string;
    sizeBase: string;
  };
}

export const theme: Theme = {
  colors: {
    primary: "#3B82F6",
    secondary: "#6366F1",
    background: "#F8F9FA",
    text: "#1F2937",
    danger: "#DC2626",
  },
  spacing: {
    small: "8px",
    medium: "16px",
    large: "32px",
  },
  fonts: {
    family: "'Segoe UI', Roboto, sans-serif",
    sizeBase: "16px",
  },
};