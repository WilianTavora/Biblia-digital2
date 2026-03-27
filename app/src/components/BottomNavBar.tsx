"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function BottomNavBar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Início", href: "/", icon: "home" },
    { name: "Biblioteca", href: "/livros", icon: "menu_book" },
    { name: "Ler", href: "/ler", icon: "auto_stories" },
    { name: "Notas", href: "/notas", icon: "import_contacts" },
  ];

  return (
    <nav className="fixed bottom-0 w-full rounded-t-[24px] z-50 bg-[#1c2026]/80 backdrop-blur-20 no-border shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
      <div className="flex justify-around items-center h-20 pb-safe px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center transition-all duration-300",
                isActive ? "text-[#e9c176] scale-110" : "text-[#c6c5d4] opacity-70 hover:opacity-100"
              )}
            >
              <span 
                className="material-symbols-outlined" 
                style={{ fontVariationSettings: `'FILL' ${isActive ? 1 : 0}` }}
              >
                {item.icon}
              </span>
              <span className="font-inter text-[10px] uppercase tracking-widest mt-1">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
