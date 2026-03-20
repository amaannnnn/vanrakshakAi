import Link from "next/link";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle/60 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent-soft">
            <span className="text-lg font-semibold text-accent">V</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-wide">
              Vanrakshak
            </span>
            <span className="text-xs text-foreground/70">AI Protection</span>
          </div>
        </Link>

        <div className="hidden items-center gap-6 text-sm text-foreground/80 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden text-xs sm:inline-flex"
          >
            <Link href="/login">Sign in</Link>
          </Button>
          <Button size="sm" className="text-xs sm:text-sm">
            Get started
          </Button>
        </div>
      </nav>
    </header>
  );
}

