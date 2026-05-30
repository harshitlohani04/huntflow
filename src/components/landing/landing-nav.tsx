import { BriefcaseBusiness, Menu } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navItems } from "./landing-data";

export function LandingNav() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link className="flex items-center gap-2 font-semibold" href="/">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BriefcaseBusiness className="size-5" />
          </span>
          HuntFlow
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              className="rounded-lg px-3 py-2 text-base text-muted-foreground hover:bg-muted hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "hidden sm:inline-flex",
            )}
            href="/signin"
          >
            Sign in
          </Link>
          <Link className={buttonVariants()} href="/signup">
            Start free
          </Link>
          <Link
            aria-label="Open navigation"
            className={cn(
              buttonVariants({ size: "icon", variant: "outline" }),
              "md:hidden",
            )}
            href="#footer"
          >
            <Menu className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
