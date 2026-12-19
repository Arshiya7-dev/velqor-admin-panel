import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import Providers from "@/providers/Providers";
import "./globals.css";
import { inter, plusJakarta, jetbrainsMono } from "./fonts";

export const metadata = {
  title: "Velqor Admin Panel",
  description: "A modern multipurpose admin dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <InitColorSchemeScript
          attribute="class"
          defaultMode="light"
        />
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <Providers>
            {children}
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
