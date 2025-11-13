import "../styles/globals.css";
import SessionProviderWrapper from "@/providers/SessionProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";

export const metadata = {
  title: "Finance Control - Управление финансами",
  description: "Личный финансовый менеджер для контроля доходов и расходов",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <ThemeProvider>
          <SessionProviderWrapper>{children}</SessionProviderWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
