import "./globals.css";
import { ThemeProvider } from "next-themes";
import Provider from "./providers";
import Header from "@/components/Header/Header";
import Login from "@/components/Login/Login";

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
            <div className="flex flex-1 min-h-0 relative">
              {children}
              <Login />
            </div>
          </Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
