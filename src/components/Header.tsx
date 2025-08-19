
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CodeXml, Home, Info, Menu, LogIn, User, LogOut } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: Info },
  { href: "/snippets", label: "Snippets", icon: CodeXml },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  const AuthButton = () => {
    if (user) {
      return (
        <>
          <Link
            href="/admin1"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "transition-colors duration-300",
              pathname.startsWith("/admin1") && "text-primary hover:text-primary font-semibold"
            )}
          >
            <User className="h-4 w-4 mr-2" />
            Dashboard
          </Link>
          <Button variant="outline" onClick={signOut}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </>
      );
    }
    return (
      <Link
        href="/login"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "transition-colors duration-300",
        )}
      >
        <LogIn className="h-4 w-4 mr-2" />
        Login
      </Link>
    );
  };

  const MobileAuthButton = ({onAction}: {onAction: () => void}) => {
    if (user) {
      return (
        <>
          <Link
            href="/admin1"
            onClick={onAction}
            className={cn("flex items-center p-2 rounded-md text-lg",
               pathname.startsWith('/admin1')
                ? "bg-primary/10 text-primary font-semibold"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <User className="h-5 w-5 mr-3" />
            Dashboard
          </Link>
          <button
            onClick={() => {
              signOut();
              onAction();
            }}
            className="flex items-center p-2 rounded-md text-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground w-full text-left"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Logout
          </button>
        </>
      )
    }
    return (
       <Link
          href="/login"
          onClick={onAction}
          className="flex items-center p-2 rounded-md text-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <LogIn className="h-5 w-5 mr-3" />
          Login
        </Link>
    )
  }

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
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex flex-1 items-center space-x-2 justify-end">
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
          <AuthButton />
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden flex flex-1 justify-end">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                 <SheetTitle className="sr-only">Main Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-4 p-4">
              <Link href="/" className="flex items-center space-x-2 mb-4">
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
                  <span className="font-bold font-headline text-lg">ZenFlow</span>
                </Link>
                {navLinks.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center p-2 rounded-md text-lg",
                      pathname === href
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {label}
                  </Link>
                ))}
                <MobileAuthButton onAction={() => setIsMobileMenuOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
