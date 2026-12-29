import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#FF6B35",
      light: "#FF8A5C",
      dark: "#E85220",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#FF477E",
      light: "#FF75A0",
      dark: "#D92E65",
      contrastText: "#FFFFFF",
    },

    success: {
      main: "#42D6A4",
    },

    warning: {
      main: "#FFC857",
    },

    info: {
      main: "#8B5CF6",
    },

    background: {
      default: "#0B0B14",
      paper: "#151526",
    },

    text: {
      primary: "#F7F5FA",
      secondary: "#A6A2B3",
    },

    divider: "rgba(255, 255, 255, 0.10)",
  },

  typography: {
    fontFamily: '"Inter", "Roboto", "Arial", sans-serif',

    h1: {
      fontWeight: 800,
      letterSpacing: "-0.04em",
    },

    h2: {
      fontWeight: 800,
      letterSpacing: "-0.03em",
    },

    h3: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 700,
    },

    h6: {
      fontWeight: 700,
    },

    body1: {
      lineHeight: 1.7,
    },

    body2: {
      lineHeight: 1.6,
    },

    button: {
      fontWeight: 700,
      textTransform: "none",
    },
  },

  shape: {
    borderRadius: 16,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "*": {
          boxSizing: "border-box",
        },
      },
    },

   MuiButton: {
  styleOverrides: {
    root: {
      borderRadius: 12,
      padding: "10px 20px",
      fontWeight: 700,
      transition: "all 0.25s ease",
    },

    contained: {
      boxShadow: "0 6px 22px rgba(255, 107, 53, 0.22)",

      "&:hover": {
        boxShadow: "0 8px 28px rgba(255, 107, 53, 0.35)",
        transform: "translateY(-2px)",
      },
    },

    outlined: {
      borderColor: "rgba(255, 255, 255, 0.18)",

      "&:hover": {
        borderColor: "#FF6B35",
        backgroundColor: "rgba(255, 107, 53, 0.08)",
      },
    },
  },
},

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          backgroundColor: "rgba(21, 21, 38, 0.72)",
          backgroundImage: "none",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 12px 40px rgba(0, 0, 0, 0.18)",
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(11, 11, 20, 0.75)",
          backgroundImage: "none",
          boxShadow: "none",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        fullWidth: true,
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: "rgba(255, 255, 255, 0.035)",

          "& fieldset": {
            borderColor: "rgba(255, 255, 255, 0.14)",
          },

          "&:hover fieldset": {
            borderColor: "rgba(255, 255, 255, 0.30)",
          },

          "&.Mui-focused fieldset": {
            borderColor: "#FF6B35",
          },
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          fontWeight: 600,
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: "all 0.2s ease",

          "&:hover": {
            backgroundColor: "rgba(255, 107, 53, 0.12)",
          },
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: "rgba(255, 255, 255, 0.10)",
        },
      },
    },
  },
});

export default theme;