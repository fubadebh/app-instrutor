"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomMenu() {
  const pathname = usePathname();

  const menuItems = [
    {
      href: "/",
      label: "Início",
      icon: "🏠",
    },
    {
      href: "/alunos",
      label: "Alunos",
      icon: "👥",
    },
    {
      href: "/nova-aula",
      label: "Nova Aula",
      icon: "➕",
    },
    {
      href: "/financeiro",
      label: "Financeiro",
      icon: "💰",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="grid grid-cols-4 h-16">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors duration-200 ${
                isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
              {isActive && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-blue-600 rounded-b-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

