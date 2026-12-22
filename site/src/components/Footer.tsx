import React from "react";
import Link from "next/link";
import "./Footer.css";

type Props = {
  title?: string;
  description?: string;
};

const Footer: React.FC<Props> = ({ title, description }) => {
  return (
    <footer className="site-footer">
      <div className="footer-row flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="footer-title text-lg font-semibold">{title || "Open-BEATBox"}</p>
          {description && <p className="footer-description text-sm">{description}</p>}
        </div>
        <nav className="footer-links flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Footer">
          <Link href="/">Home</Link>
          {/* Static Sphinx HTML manual paths are served outside the Next.js router. */}
          {/* eslint-disable @next/next/no-html-link-for-pages */}
          <a href="/docs/manual/">Manual</a>
          <a href="/docs/manual/build/">Build your own</a>
          <a href="/docs/manual/software/">Software</a>
          {/* eslint-enable @next/next/no-html-link-for-pages */}
          <Link href="/gallery/">Gallery</Link>
          <Link href="/community/">How to cite</Link>
          <a href="https://github.com/Open-BeatBox" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </nav>
      </div>
      <p className="footer-credits">
        Made with ♥ by{" "}
        <a href="https://neuronautix.com" target="_blank" rel="noopener noreferrer">NeuroNautix</a>
        {" | "}
        <a href="https://dhuzard.github.io" target="_blank" rel="noopener noreferrer">Damien Huzard</a>
      </p>
    </footer>
  );
};

export default Footer;
