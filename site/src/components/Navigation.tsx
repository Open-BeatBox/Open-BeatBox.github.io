import React from "react";
import Link from "next/link";
import { NavigationItem } from "@/types/content";

type Props = {
  items: NavigationItem[];
  onNavigate?: () => void;
};

const Navigation: React.FC<Props> = ({ items, onNavigate }) => {
  return (
    <nav className="flex flex-col gap-2 md:flex-row md:items-center md:gap-5" aria-label="Main navigation">
      {items.map((item) => {
        const isStaticOrExternal =
          item.href.startsWith("http") || item.href.startsWith("/docs/");
        if (isStaticOrExternal) {
          return (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-sm font-medium transition"
              onClick={onNavigate}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {item.title}
            </a>
          );
        }
        return (
          <Link
            key={item.href}
            href={item.href}
            className="nav-link text-sm font-medium transition"
            onClick={onNavigate}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
};

export default Navigation;
