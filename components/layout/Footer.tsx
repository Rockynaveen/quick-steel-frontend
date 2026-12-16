"use client";

import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useAppUI } from "@/components/providers/AppUIProvider";
import { contactInfo, quickLinks } from "@/data/navigation";
import { businessServices, primeServices } from "@/data/services";

const socialLinks = [
  {
    name: "Facebook",
    icon: (
      <path d="M14 22V13h3l.5-3.5H14V7c0-1 .4-1.7 1.9-1.7H18V2.2A24 24 0 0 0 15 2c-3 0-5 1.8-5 5v2.5H7V13h3v9z" />
    ),
  },
  {
    name: "Instagram",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".5" />
      </g>
    ),
  },
  {
    name: "LinkedIn",
    icon: (
      <path d="M3 9h4v12H3zm2-6a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 3zm5 6h3.7v1.7C15 8 21 7.6 21 14v7h-4v-6.5c0-3.1-3.2-3.1-3.2 0V21H10z" />
    ),
  },
  {
    name: "YouTube",
    icon: (
      <path
        fillRule="evenodd"
        d="M2 8Q2 5 6 5h12q4 0 4 3v8q0 3-4 3H6q-4 0-4-3zm8 1v6l5-3z"
      />
    ),
  },
] as const;

const serviceColumns = [
  { heading: "Prime Customer", items: primeServices },
  { heading: "Businesses", items: businessServices },
] as const;

export function Footer() {
  const { showDetail } = useAppUI();

  return (
    <footer>
      <div className="wrap foot-grid">
        <div className="identity">
          <a href="#home" className="foot-brand">
            <BrandLogo />
          </a>
          <p>Everyday payments and banking for individuals and local businesses.</p>
          <div className="socials">
            {socialLinks.map(({ name, icon }) => (
              <button
                key={name}
                aria-label={name}
                onClick={() =>
                  showDetail(name, "Social profiles are not connected in this demo.")
                }
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {icon}
                </svg>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3>Quick links</h3>
          {quickLinks.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>

        {serviceColumns.map(({ heading, items }) => (
          <div key={heading}>
            <h3>{heading}</h3>
            {items.map(({ name, slug, description }) => (
              <button key={slug} onClick={() => showDetail(name, description)}>
                {name}
              </button>
            ))}
          </div>
        ))}

        <div className="foot-contact">
          <h3>Get in touch</h3>
          <address>
            <span>
              <MapPin />
              {contactInfo.addressLines[0]}
              <br />
              {contactInfo.addressLines[1]}
              <br />
              {contactInfo.addressLines[2]}
            </span>
            <span>
              <Mail />
              {contactInfo.email}
            </span>
            <span>
              <Phone />
              {contactInfo.phone}
            </span>
            <small>{contactInfo.note}</small>
          </address>
        </div>
      </div>

      <div className="wrap credits">
        <span>© 2026 QuickSettle. All rights reserved.</span>
        <span>
          Designed by{" "}
          <a href="https://sunseaz.com" target="_blank" rel="noopener noreferrer">
            Sunseaz <ArrowUpRight size={15} />
          </a>
        </span>
        <a href="#home" className="back-top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
