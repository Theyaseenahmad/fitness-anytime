'use client';
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import logo from "@/assets/logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/facilities", label: "Facilities" },
  // { to: "/team", label: "Advocate" },
  // { to: "#", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Helper function to determine if a route is currently active
  const checkActive = (to: string) => {
    if (to === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(to);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 overflow-hidden rounded-sm border border-gold bg-white flex items-center justify-center">
              <Image
                src={logo}
                alt="Fitness Anytime Logo"
                width={40}
                height={40}
                className="object-cover"
              />
            </div>
          <div className="leading-tight">
            <div className="font-serif text-lg tracking-wide">Fitness Anytime</div>
            <div className="text-[0.6rem] tracking-[0.3em] uppercase text-muted-foreground">Gym · Est. 2020</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-9">
          {nav.map((item) => {
            const isActive = checkActive(item.to);
            return (
              <Link
                key={item.to}
                href={item.to}
                className={`text-[0.78rem] uppercase tracking-[0.18em] transition-colors ${
                  isActive 
                    ? "text-gold font-medium" 
                    : "text-foreground/80 hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link href="/contact" className="btn-gold btn-gold-hover">
            Book Membership
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="lg:hidden text-foreground p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {open && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-in">
          <div className="container-x py-6 flex flex-col gap-1">
            {nav.map((item) => {
              const isActive = checkActive(item.to);
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  onClick={() => setOpen(false)}
                  className={`py-3 text-sm uppercase tracking-[0.18em] border-b border-border/50 transition-colors ${
                    isActive 
                      ? "text-gold font-medium" 
                      : "text-foreground/80 hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-gold btn-gold-hover mt-4 self-start">
              Book Membership
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}