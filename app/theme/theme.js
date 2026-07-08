import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#8B5CF6",
    },

    background: {
      default: "#080A12",
      paper: "#111827",
    },

    text: {
      primary: "#FFFFFF",
      secondary: "#94A3B8",
    },

    divider: "rgba(255,255,255,0.08)",
  },

  shape: {
    borderRadius: 16,
  },

  typography: {
    fontFamily: "var(--font-geist-sans)",

    h1: {
      fontWeight: 700,
      fontSize: "4rem",
      lineHeight: 1.1,
    },

    h2: {
      fontWeight: 600,
    },

    body1: {
      fontSize: "1rem",
      lineHeight: 1.7,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
});

export default theme;