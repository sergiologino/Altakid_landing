import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { APP_RUSTORE_URL, PARENTAL_CONTROL_REVIEW_PATH, WEB_PARENT_APP_URL } from "@/lib/links";

const navLinks: { name: string; to: string }[] = [
  { name: "Возможности", to: "/funkcii" },
  { name: "Как это работает", to: "/kak-eto-rabotaet" },
  { name: "iPhone / веб", to: "/dlya-iphone" },
  { name: "Тарифы", to: "/#tarify" },
  { name: "Сравнение приложений", to: PARENTAL_CONTROL_REVIEW_PATH },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-white/40 backdrop-blur-sm py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg group-hover:scale-105 transition-transform ring-1 ring-primary/10">
            <img
              src="/favicon.svg"
              alt="Логотип AltaKid — родительский контроль"
              className="w-full h-full"
              width={40}
              height={40}
              loading="eager"
              decoding="async"
            />
          </div>
          <span className="text-2xl font-heading font-bold text-foreground tracking-tight">
            AltaKid
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-5 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="rounded-full text-primary font-semibold"
          >
            <a href={WEB_PARENT_APP_URL} target="_blank" rel="noopener noreferrer">
              Веб-кабинет
            </a>
          </Button>
          <Button
            asChild
            className="rounded-full px-5 font-bold shadow-lg hover:shadow-primary/25 transition-all hover:-translate-y-0.5"
          >
            <a href={APP_RUSTORE_URL} target="_blank" rel="noopener noreferrer">
              RuStore
            </a>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" aria-label="Открыть меню">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex flex-col gap-5 mt-10">
              {navLinks.map((link) => (
                <SheetClose key={link.to} asChild>
                  <Link to={link.to} className="text-lg font-medium text-foreground hover:text-primary">
                    {link.name}
                  </Link>
                </SheetClose>
              ))}
              <Button asChild variant="outline" className="w-full mt-2 rounded-full">
                <a href={WEB_PARENT_APP_URL} target="_blank" rel="noopener noreferrer">
                  Веб-кабинет
                </a>
              </Button>
              <Button asChild className="w-full rounded-full">
                <a href={APP_RUSTORE_URL} target="_blank" rel="noopener noreferrer">
                  Скачать (RuStore)
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
