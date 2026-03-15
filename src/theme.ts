import { defineStyle, extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

export default extendTheme({
  config,
  fonts: {
    heading:
      'var(--font-display), "Arial Narrow", "Franklin Gothic Medium", sans-serif',
    body:
      'var(--font-body), "Segoe UI", "Helvetica Neue", "Hiragino Sans", sans-serif',
  },
  semanticTokens: {
    colors: {
      brand: {
        50: "#fff0e8",
        100: "#ffd2c1",
        200: "#f2a98e",
        300: "#d85d3f",
        400: "#bb482e",
        500: "#953420",
        600: "#6d2415",
        700: "#4b180d",
        800: "#321108",
        900: "#1f0a05",
      },
      canvas: {
        900: "#091523",
        800: "#122236",
        700: "#1a3148",
        600: "#274561",
      },
      accent: {
        gold: "#d7ad5b",
        denim: "#6c88a3",
        cream: "#f2e6cf",
        steel: "#9aabb6",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 700,
        letterSpacing: "0.06em",
        borderRadius: "full",
        textTransform: "uppercase",
      },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: "30px",
          border: "1px solid",
          borderColor: "rgba(242, 230, 207, 0.12)",
          bg: "rgba(10, 23, 38, 0.84)",
          backdropFilter: "blur(18px)",
          boxShadow: "0 24px 80px rgba(0, 0, 0, 0.28)",
        },
      },
    },
    Menu: {
      baseStyle: {
        list: {
          bg: "rgba(9, 20, 33, 0.96)",
          borderColor: "rgba(242, 230, 207, 0.18)",
          borderRadius: "22px",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.36)",
          p: 2,
        },
        item: {
          borderRadius: "16px",
          _hover: {
            bg: "rgba(216, 93, 63, 0.14)",
          },
          _focus: {
            bg: "rgba(216, 93, 63, 0.14)",
          },
        },
      },
    },
    Drawer: {
      baseStyle: {
        dialog: {
          bg: "rgba(9, 20, 33, 0.98)",
          borderLeft: "1px solid rgba(242, 230, 207, 0.14)",
          boxShadow: "0 24px 80px rgba(0, 0, 0, 0.42)",
        },
      },
    },
    Accordion: {
      baseStyle: {
        container: {
          border: "none",
        },
      },
    },
  },
  styles: {
    global: defineStyle({
      "html, body": {
        minHeight: "100%",
        scrollBehavior: "smooth",
        bg: "canvas.900",
        overflowX: "clip",
      },
      body: {
        minW: "320px",
        bg: "linear-gradient(180deg, #091523 0%, #10263b 52%, #0a1828 100%)",
        color: "rgba(250, 244, 235, 0.94)",
        position: "relative",
        fontFeatureSettings: '"ss01" on, "cv01" on',
      },
      "body::before": {
        content: '""',
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        bgImage:
          "radial-gradient(circle at 18% 0%, rgba(215, 173, 91, 0.12), transparent 28%), radial-gradient(circle at 82% 10%, rgba(216, 93, 63, 0.14), transparent 24%), linear-gradient(180deg, rgba(255,255,255,0.02), transparent 24%), linear-gradient(90deg, rgba(242,230,207,0.03) 1px, transparent 1px)",
        bgSize: "auto, auto, auto, 28px 28px",
        opacity: 0.82,
      },
      "body::after": {
        content: '""',
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        bgImage:
          "linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.02) 48%, transparent 52%), linear-gradient(180deg, rgba(9,21,35,0) 0%, rgba(9,21,35,0.32) 100%)",
        backgroundSize: "320px 320px, auto",
        mixBlendMode: "screen",
        opacity: 0.25,
      },
      "::selection": {
        bg: "rgba(216, 93, 63, 0.28)",
        color: "#fff8f1",
      },
      a: {
        transition: "all .2s ease",
      },
      ".star": {
        "&.full": {
          background: "url(/static/images/star/star.png) no-repeat",
          backgroundSize: "auto 100%",
        },
        "&.empty": {
          background: "url(/static/images/star/empty-star.png) no-repeat",
          backgroundSize: "auto 100%",
        },
        "&.half": {
          background: "url('/static/images/star/half-star.png') no-repeat, url('/static/images/star/empty-star.png') no-repeat",
          backgroundSize: "auto 100%, auto 100%",
        },
      },
      ".ad-placeholder": {
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
        color: "rgba(242, 230, 207, 0.68)",
        letterSpacing: "0.28em",
        fontSize: "10px",
        textTransform: "uppercase",
      },
      ".ad-placeholder > ins": {
        display: "block",
        maxWidth: "100% !important",
      },
      ".ad-placeholder iframe": {
        maxWidth: "100% !important",
        maxHeight: "100% !important",
      },
      ".ad-placeholder > ins[data-ad-status='unfilled']": {
        display: "none !important",
      },
      ".ad-placeholder > ins[data-ad-status='unfilled'] + script + *": {
        display: "none !important",
      },
      "#description a": {
        color: "brand.300",
      },
      "*::-webkit-scrollbar": {
        width: "10px",
        height: "10px",
      },
      "*::-webkit-scrollbar-thumb": {
        background: "rgba(242, 230, 207, 0.16)",
        borderRadius: "999px",
      },
      "*::-webkit-scrollbar-track": {
        background: "transparent",
      },
    }),
  },
});
