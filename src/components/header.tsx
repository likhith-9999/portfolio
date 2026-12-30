"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";

export function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !button.current?.closest("header")?.contains(event.target)
      )
        setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <div className="wrap flex items-center">
        <a
          className="brand mr-auto"
          href="#top"
          aria-label="LR. Back to top"
          onClick={() => setOpen(false)}
        >
          LR.
        </a>
        <button
          className="icon md:order-last"
          aria-label="Toggle light and dark mode"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <Sun className="sun" />
          <Moon className="moon" />
        </button>
        <button
          className="icon md:hidden"
          ref={button}
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          className={open ? "flex" : "hidden md:flex"}
        >
          {["Experience", "Writing", "About", "Contact"].map((link) => (
            <a
              key={link}
              href={"#" + link.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
