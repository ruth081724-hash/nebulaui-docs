import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { useLocation } from "wouter";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const isHome = location === "/";

  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <div className="flex-1">
        {isHome ? (
          children
        ) : (
          <div className="container max-w-screen-2xl flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
            <Sidebar />
            <main className="relative py-6 lg:gap-10 lg:py-8 xl:grid xl:grid-cols-[1fr_200px]">
              <div className="mx-auto w-full min-w-0">
                {children}
              </div>
              <div className="hidden text-sm xl:block">
                {/* Optional Table of Contents could go here */}
              </div>
            </main>
          </div>
        )}
      </div>
      <footer className="border-t border-border/40 py-6 md:px-8 md:py-0 mt-auto">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row max-w-screen-2xl">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by NebulaUI Team. The source code is available on{" "}
            <a
              href="https://github.com/nebulaui/library"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
