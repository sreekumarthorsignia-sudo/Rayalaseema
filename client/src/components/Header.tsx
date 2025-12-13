import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Sun, Moon, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import { useTheme } from "@/lib/theme-context";

const navItems = [
  { href: "/", labelEn: "Home", labelTe: "హోమ్" },
  { href: "/districts", labelEn: "Districts", labelTe: "జిల్లాలు" },
  { href: "/tourism", labelEn: "Tourism", labelTe: "పర్యాటకం" },
  { href: "/learn", labelEn: "Learn", labelTe: "నేర్చుకోండి" },
  { href: "/services", labelEn: "Services", labelTe: "సేవలు" },
  { href: "/contact", labelEn: "Contact", labelTe: "సంప్రదించండి" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0" data-testid="link-brand-home">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-bold text-sm">R</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-heading font-semibold text-foreground">Rayalaseema</span>
              <span className="text-muted-foreground text-sm">.info</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" data-testid="nav-desktop">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive(item.href) ? "secondary" : "ghost"}
                  size="sm"
                  className={isActive(item.href) ? "font-medium" : ""}
                  data-testid={`nav-${item.labelEn.toLowerCase()}`}
                >
                  {language === "te" ? item.labelTe : item.labelEn}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLanguage(language === "en" ? "te" : "en")}
              aria-label={t("Switch to Telugu", "Switch to English")}
              data-testid="button-language-toggle"
            >
              <Globe className="h-4 w-4" />
            </Button>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              {language === "en" ? "EN" : "తె"}
            </span>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={t("Toggle theme", "థీమ్ మార్చండి")}
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={t("Toggle menu", "మెను మార్చండి")}
              data-testid="button-mobile-menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <nav className="lg:hidden py-4 border-t border-border" data-testid="nav-mobile">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                  <Button
                    variant={isActive(item.href) ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    data-testid={`nav-mobile-${item.labelEn.toLowerCase()}`}
                  >
                    {language === "te" ? item.labelTe : item.labelEn}
                  </Button>
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
