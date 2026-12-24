import { Logo } from "@/components/Logo.tsx";
import { ThemeToggle } from "@/components/ThemeToggle.tsx";

export function Nav(props: { currentPath?: string }) {
  const { currentPath } = props;
  const isActive = (path: string) => currentPath === path ? "page" : path !== "/" && currentPath?.startsWith(`${path}/`) ? "true" : undefined;

  return (
    <header className="border-b-2 border-ink bg-paper/95 sticky top-0 z-50 backdrop-blur-sm">
      <div className="shell flex items-center justify-between gap-3 py-3">
        <a href="/" className="display text-xl font-semibold tracking-tight inline-flex items-center gap-1.5">
          <Logo className="size-[1.6em]" />
          <span className="sr-only md:not-sr-only">Robin&nbsp;Rehbein.</span>
        </a>
        <nav className="flex items-center gap-4 max-[359px]:gap-2 md:gap-8">
          <a
            href="/"
            aria-current={isActive("/")}
            className="nav-link eyebrow hover:text-green transition-colors aria-[current]:text-green"
          >
            Home
          </a>
          <a
            href="/work"
            aria-current={isActive("/work")}
            className="nav-link eyebrow hover:text-green transition-colors aria-[current]:text-green"
          >
            Work
          </a>
          <a
            href="/about"
            aria-current={isActive("/about")}
            className="nav-link eyebrow hover:text-green transition-colors aria-[current]:text-green"
          >
            About
          </a>
          <a
            href="#contact"
            className="nav-link eyebrow hover:text-green transition-colors"
          >
            Contact
          </a>
          <span className="hidden md:inline-flex items-center gap-2 eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Fully booked
          </span>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
