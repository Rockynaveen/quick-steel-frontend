"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useAppUI } from "@/components/providers/AppUIProvider";
import { businessServices, primeServices } from "@/data/services";
import type { ServiceCategory } from "@/types";

const serviceGroups = [
  { key: "prime" as ServiceCategory, label: "Prime Customer", items: primeServices },
  { key: "businesses" as ServiceCategory, label: "Businesses", items: businessServices },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState("");
  const { showDetail, setServiceTab } = useAppUI();

  useEffect(() => {
    function handleDocumentClick() {
      setOpenDropdown("");
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown("");
        setMenuOpen(false);
      }
    }
    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header>
      <div className="wrap bar">
        <a href="#home">
          <BrandLogo />
        </a>
        <nav className={menuOpen ? "show" : ""} onClick={() => setMenuOpen(false)}>
          <a href="#home" className="active">
            Home
          </a>
          {serviceGroups.map(({ key, label, items }) => (
            <div className="group" key={label}>
              <button
                aria-expanded={openDropdown === label}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown(openDropdown === label ? "" : label);
                }}
              >
                {label}
                <ChevronDown size={15} />
              </button>
              {openDropdown === label && (
                <div className="drop">
                  <a href="#services" onClick={() => setServiceTab(key)}>
                    All services <ArrowRight size={16} />
                  </a>
                  {items.map(({ name, slug, description }) => (
                    <button key={slug} onClick={() => showDetail(name, description)}>
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button onClick={() => showDetail("Loans", primeServices[3].description)}>
            Loans
          </button>
          <a href="#company">Company</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <button
          className="btn login"
          onClick={() =>
            showDetail(
              "QuickSettle Login",
              "Sign-in is unavailable in this demo. You can explore all services without an account."
            )
          }
        >
          Login <ArrowUpRight size={18} />
        </button>
        <button
          className="mobile"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
