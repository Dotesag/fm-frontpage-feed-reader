import "./globals.css";
import { ThemeProvider } from "next-themes";
import Provider from "./providers";
import Header from "@/components/Header/Header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex h-dvh flex-col bg-bg-primary text-text-primary">
        <ThemeProvider enableSystem attribute="class" defaultTheme="system">
          <Provider>
            <Header />
            {children}
          </Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
