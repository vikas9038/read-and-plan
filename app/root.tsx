import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation, useNavigate } from "react-router";
import type { Route } from "./+types/root";
import colorSchemeApi from "@dazl/color-scheme/client?url";
import { ErrorBoundary as ErrorBoundaryRoot } from "~/components/error-boundary/error-boundary";
import "./styles/reset.css";
import "./styles/global.css";
import "./styles/theme.css";
import { useColorScheme } from "@dazl/color-scheme/react";
import favicon from "/favicon.svg";
import styles from "./root.module.css";
import { NavigationHeader } from "./blocks/__global/navigation-header";
import { BreadcrumbNavigation } from "./blocks/__global/breadcrumb-navigation";
import { FooterInformation } from "./blocks/__global/footer-information";
import { Sidebar } from "./components/sidebar/sidebar";
import { AuthProvider, useAuth } from "./hooks/use-auth";
import { useEffect } from "react";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: favicon, type: "image/svg+xml" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap",
  },
];

const AUTH_ROUTES = ['/', '/login', '/forgot-password', '/setup/super-admin-signup'];

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const isAuthPage = AUTH_ROUTES.includes(location.pathname) || location.pathname.startsWith('/reset-password');

  useEffect(() => {
    if (!isAuthPage && !isLoggedIn) {
      navigate('/login', { replace: true });
    }
  }, [isAuthPage, isLoggedIn, navigate]);

  if (isAuthPage) {
    return (
      <div className={styles.appLayout}>
        <Outlet />
      </div>
    );
  }

  if (!isLoggedIn) return null;

  return (
    <div className={styles.appLayout}>
      <div className={styles.header}>
        <NavigationHeader />
        <BreadcrumbNavigation />
      </div>
      <div className={styles.appMain}>
        <Sidebar />
        <main className={styles.pageContent}>
          <Outlet />
        </main>
      </div>
      <FooterInformation />
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { rootCssClass, resolvedScheme } = useColorScheme();
  return (
    <html lang="en" suppressHydrationWarning className={rootCssClass} style={{ colorScheme: resolvedScheme }}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <script src={colorSchemeApi} data-light-class="light-theme" data-dark-class="dark-theme"></script>
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}

export const ErrorBoundary = ErrorBoundaryRoot;
