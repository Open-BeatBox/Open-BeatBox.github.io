'use client';

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import Navigation from "./Navigation";
import { NavigationItem } from "@/types/content";
import "./Header.css";

type Props = {
  items: NavigationItem[];
  logo?: string;
  title?: string;
};

const Header: React.FC<Props> = ({ items, logo }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-brand" onClick={() => setMenuOpen(false)}>
          {logo && (
            <>
              <Image
                src={logo}
                alt=""
                width={32}
                height={32}
                className="site-brand-logo logo-light"
              />
              <Image
                src="/images/beatbox-logo-dark.png"
                alt=""
                width={32}
                height={32}
                className="site-brand-logo logo-dark"
              />
            </>
          )}
          <span className="site-brand-name">Open-BEATBox</span>
        </Link>

        <div className="site-header-nav-desktop">
          <Navigation items={items} />
        </div>

        <div className="site-header-actions">
          <a
            href="https://github.com/Open-BeatBox"
            className="site-github-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <span aria-hidden>↗</span>
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="site-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="site-header-nav-mobile">
          <Navigation items={items} onNavigate={() => setMenuOpen(false)} />
        </div>
      )}
    </header>
  );
};

export default Header;
