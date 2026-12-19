import { createTheme } from "@mui/material/styles";

const theme = createTheme({

    cssVariables: {
        colorSchemeSelector: "class",
    },

    spacing: 4,

    colorSchemes: {
        light: {
            palette: {
                primary: {
                    main: "#3B82F6",
                    light: "#60A5FA",
                    dark: "#2563EB",
                    contrastText: "#FFFFFF",
                },

                secondary: {
                    main: "#64748B",
                    light: "#94A3B8",
                    dark: "#475569",
                    contrastText: "#FFFFFF",
                },

                background: {
                    default: "#F8FAFC",
                    paper: "#FFFFFF",
                },

                text: {
                    primary: "#0F172A",
                    secondary: "#64748B",
                    disabled: "#94A3B8",
                },

                divider: "#E2E8F0",

                success: {
                    main: "#16A34A",
                    light: "#DCFCE7",
                    dark: "#15803D",
                    contrastText: "#FFFFFF",
                },

                warning: {
                    main: "#D97706",
                    light: "#FEF3C7",
                    dark: "#B45309",
                    contrastText: "#FFFFFF",
                },

                error: {
                    main: "#DC2626",
                    light: "#FEE2E2",
                    dark: "#B91C1C",
                    contrastText: "#FFFFFF",
                },

                info: {
                    main: "#0284C7",
                    light: "#E0F2FE",
                    dark: "#0369A1",
                    contrastText: "#FFFFFF",
                },
            },
        },

        dark: {
            palette: {
                primary: {
                    main: "#60A5FA",
                    light: "#93C5FD",
                    dark: "#3B82F6",
                    contrastText: "#0F172A",
                },

                secondary: {
                    main: "#94A3B8",
                    light: "#CBD5E1",
                    dark: "#64748B",
                    contrastText: "#0F172A",
                },

                background: {
                    default: "#0F172A",
                    paper: "#1E293B",
                },

                text: {
                    primary: "#F1F5F9",
                    secondary: "#94A3B8",
                    disabled: "#64748B",
                },

                divider: "#334155",

                success: {
                    main: "#4ADE80",
                    light: "#86EFAC",
                    dark: "#22C55E",
                    contrastText: "#052E16",
                },

                warning: {
                    main: "#FBBF24",
                    light: "#FDE68A",
                    dark: "#F59E0B",
                    contrastText: "#451A03",
                },

                error: {
                    main: "#F87171",
                    light: "#FCA5A5",
                    dark: "#EF4444",
                    contrastText: "#450A0A",
                },

                info: {
                    main: "#38BDF8",
                    light: "#7DD3FC",
                    dark: "#0EA5E9",
                    contrastText: "#082F49",
                },
            },
        },
    },

    typography: {
        fontFamily: "var(--font-inter), Arial, sans-serif",

        fontWeightLight: 300,
        fontWeightRegular: 400,
        fontWeightMedium: 500,
        fontWeightBold: 700,

        h1: {
            fontFamily: "var(--font-plus-jakarta), sans-serif",
            fontSize: "clamp(1.75rem, 2.5vw, 2rem)",
            fontWeight: 700,
            lineHeight: 1.3,
            letterSpacing: "-0.04em",
        },

        h2: {
            fontFamily: "var(--font-plus-jakarta), sans-serif",
            fontSize: "1.75rem",
            fontWeight: 700,
            lineHeight: 1.35,
            letterSpacing: "-0.03em",
        },

        h3: {
            fontFamily: "var(--font-plus-jakarta), sans-serif",
            fontSize: "1.5rem",
            fontWeight: 600,
            lineHeight: 1.4,
            letterSpacing: "-0.02em",
        },

        h4: {
            fontFamily: "var(--font-plus-jakarta), sans-serif",
            fontSize: "1.25rem",
            fontWeight: 600,
            lineHeight: 1.4,
        },

        h5: {
            fontFamily: "var(--font-plus-jakarta), sans-serif",
            fontSize: "1.125rem",
            fontWeight: 600,
            lineHeight: 1.5,
        },

        h6: {
            fontFamily: "var(--font-plus-jakarta), sans-serif",
            fontSize: "1rem",
            fontWeight: 600,
            lineHeight: 1.5,
        },

        subtitle1: {
            fontSize: "0.9375rem",
            fontWeight: 500,
            lineHeight: 1.5,
        },

        subtitle2: {
            fontSize: "0.875rem",
            fontWeight: 500,
            lineHeight: 1.5,
        },

        body1: {
            fontSize: "0.875rem",
            fontWeight: 400,
            lineHeight: 1.6,
        },

        body2: {
            fontSize: "0.8125rem",
            fontWeight: 400,
            lineHeight: 1.6,
        },

        paragraph: {
            fontSize: "0.875rem",
            fontWeight: 400,
            lineHeight: 1.8,
        },

        label: {
            fontSize: "0.8125rem",
            fontWeight: 500,
            lineHeight: 1.5,
        },

        span: {
            fontSize: "0.875rem",
            fontWeight: 400,
            lineHeight: 1.5,
        },

        caption: {
            fontSize: "0.75rem",
            fontWeight: 400,
            lineHeight: 1.5,
        },

        overline: {
            fontSize: "0.6875rem",
            fontWeight: 600,
            lineHeight: 1.5,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
        },

        button: {
            fontSize: "0.875rem",
            fontWeight: 600,
            lineHeight: 1.5,
            textTransform: "none",
        },
    },

    components: {
        MuiTypography: {
            defaultProps: {
                variantMapping: {
                    paragraph: "p",
                    label: "label",
                    span: "span",
                },
            },
        },
    },

    shape: {
        borderRadius: 8,
    },

    shadows: [
        "none",
        "0px 1px 2px rgba(15, 23, 42, 0.04)",
        "0px 1px 3px rgba(15, 23, 42, 0.06)",
        "0px 4px 8px rgba(15, 23, 42, 0.06)",
        "0px 4px 12px rgba(15, 23, 42, 0.08)",
        "0px 8px 20px rgba(15, 23, 42, 0.10)",

        ...Array.from({ length: 19 }, (_, index) => {
            const blur = 12 + index * 2;
            const opacity = 0.08 + index * 0.005;

            return `0px 4px ${blur}px rgba(15, 23, 42, ${opacity.toFixed(3)})`;
        }),
    ],
});

export default theme;