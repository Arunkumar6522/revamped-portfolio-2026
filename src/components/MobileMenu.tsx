"use client";

import { useState } from "react";
import { navItems } from "@/data/nav";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    document.body.classList.toggle("overflow-hidden", next);
  };

  return (
    <>
      <div className="action-open-mobile d-lg-none">
        <button 
          className="tf-btn-icon style-2" 
          onClick={toggle}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          type="button"
        >
          <div className={`btn-mobile-menu${open ? " close" : ""}`}>
            <span />
          </div>
        </button>
        <div className={`nav-mobile-list${open ? " open" : ""}`}>
          <ul className="nav-mobile-item">
            {navItems.map((item, i) => (
              <div key={item.href + i}>
                <li className="nav-item">
                  <a href={item.href} className="item-link scroll-link" onClick={() => setOpen(false)}>
                    <i className={`icon ${item.icon}`} />
                    <p className="tool-tip text-caption">{item.label}</p>
                  </a>
                </li>
                {item.separator === "after" && <li className="br-line" />}
              </div>
            ))}
          </ul>
        </div>
      </div>
      <div 
        className={`overlay-pop${open ? " open" : ""}`} 
        onClick={toggle}
        role="button"
        aria-label="Close navigation menu"
        tabIndex={open ? 0 : -1}
      />
    </>
  );
}
