"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CodeXml, Home, NotebookPen, Info } from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: Info },
  { href: "/snippets", label: "Snippets", icon: CodeXml },
  { href: "/admin/create", label: "Create", icon: NotebookPen },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-primary"
            >
              <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
              <path d="M12 3v7" />
              <path d="m5 8.5 7 7" />
              <path d="m19 8.5-7 7" />
            </svg>
            <span className="font-bold font-headline">ZenFlow</span>
          </Link>
        </div>
        <nav className="flex flex-1 items-center space-x-2 justify-end">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "transition-colors duration-300",
                  isActive
                    ? "text-primary hover:text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4 mr-2" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
