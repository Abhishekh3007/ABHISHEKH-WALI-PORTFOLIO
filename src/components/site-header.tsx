"use client";

import { MenuIcon, XIcon } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { BrandContextMenu } from "@/components/brand-context-menu";
import { ToggleTheme } from "@/components/toggle-theme";

const CommandMenu = dynamic(() =>
  import("./command-menu").then((mod) => mod.CommandMenu)
);
const links = [
  { href: "projects", label: "Work" },
  { href: "about", label: "About" },
  { href: "experience", label: "Experience" },
  { href: "beyond-code", label: "Off-screen" },
  { href: "contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -55% 0px" }
    );
    links.forEach(({ href }) => {
      const section = document.getElementById(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <header
      className="portfolio-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="site-width header-inner">
        <BrandContextMenu>
          <Link
            href="/"
            className="identity"
            aria-label="aw. Abhishek Wali Systems & perspectives — home"
          >
            <span className="identity-mark" aria-hidden="true">
              aw<span>.</span>
            </span>
            <span className="identity-caption">
              Abhishek Wali
              <br />
              <span>Systems & perspectives</span>
            </span>
          </Link>
        </BrandContextMenu>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={`/#${href}`}
              aria-current={active === href ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <CommandMenu />
          <ToggleTheme />
          <button
            className="icon-button menu-toggle"
            type="button"
            ref={menuButton}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <XIcon size={20} aria-hidden="true" />
            ) : (
              <MenuIcon size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-navigation site-width"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {links.map(({ href, label }, index) => (
          <a key={href} href={`/#${href}`} onClick={() => setOpen(false)}>
            <span className="folio-label">0{index + 1}</span>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
