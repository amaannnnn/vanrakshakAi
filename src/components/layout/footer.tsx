export function Footer() {
  return (
    <footer className="border-t border-border-subtle/60 bg-background/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
        <p>© {new Date().getFullYear()} Vanrakshak AI. All rights reserved.</p>
        <div className="flex flex-wrap gap-4">
          <a href="#privacy" className="hover:text-accent">
            Privacy
          </a>
          <a href="#terms" className="hover:text-accent">
            Terms
          </a>
          <a href="#contact" className="hover:text-accent">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

