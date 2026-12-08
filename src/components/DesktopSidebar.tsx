"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { navItems } from "@/data/nav";

type DesktopSidebarProps = {
  positionClass?: string;
};

export function DesktopSidebar({ positionClass = "pst-v1" }: DesktopSidebarProps = {}) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const handleToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const goTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`sidebar-tools ${positionClass}`}>
      <div className="nav-top">
        <button 
          className={`tf-btn-icon toggle-switch-mode${mounted && theme === "dark" ? " active" : ""}`} 
          onClick={handleToggle}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          type="button"
        >
          <i className="icon icon-light" />
        </button>
      </div>
      <ul className="nav-list">
        {navItems.map((item, i) => (
            <li  key={item.href + i} className="nav-item">
              <a href={item.href} className="item-link scroll-link" aria-label={item.label}>
                <i className={`icon ${item.icon}`} />
                <p className="tool-tip text-caption">{item.label}</p>
              </a>
            </li>
        ))}
      </ul>
      <div className="nav-bottom">
        <a href="#" className="tf-btn-icon go-top" onClick={goTop} aria-label="Go to top">
          <i className="icon icon-arrow-top" />
        </a>
      </div>
    </div>
  );
}
