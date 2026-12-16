import Image from "next/image";
import type { ReactNode } from "react";
import { partnerLogos } from "@/data/services";
import type { PartnerBrandKey } from "@/types";

const BRAND_MARKS: Record<PartnerBrandKey, ReactNode> = {
  castler: (
    <span className="p-brand" aria-label="Castler">
      <svg viewBox="0 0 28 20" width="24" height="17" aria-hidden="true">
        <path d="M1 19 8 3l7 16H1Zm12 0 6-12 8 12H13Z" fill="#c79b3b" />
      </svg>
      <span className="p-stack">
        <strong style={{ color: "#3d6b2c", letterSpacing: ".03em", fontSize: "14px" }}>
          CASTLER
        </strong>
        <small style={{ color: "#8c7b4f", fontSize: "6.5px", letterSpacing: ".12em" }}>
          TRUST AS A SERVICE
        </small>
      </span>
    </span>
  ),
  credopay: (
    <span className="p-brand" aria-label="CredoPay">
      <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
        <circle cx="14" cy="14" r="12.5" fill="none" stroke="#1b7a46" strokeWidth="1.5" />
        <path d="M13 8a6 6 0 1 0 0 12v-3a3 3 0 1 1 0-6V8Z" fill="#0284c7" />
        <path d="M15 8h4a4 4 0 0 1 0 8h-2v4h-2V8Zm2 2.5v3h2a1.5 1.5 0 0 0 0-3h-2Z" fill="#16a34a" />
      </svg>
      <span className="p-stack">
        <strong style={{ color: "#334155", letterSpacing: ".02em", fontSize: "13.5px" }}>
          CREDOPAY
        </strong>
        <small style={{ color: "#64748b", fontSize: "6.5px", letterSpacing: ".1em" }}>
          WHAT IT TAKES
        </small>
      </span>
    </span>
  ),
  insurancedekho: (
    <span className="p-brand" aria-label="InsuranceDekho">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M4 5h10a6 6 0 0 1 6 6v2c0 4.2-4 7.3-8 9-4-1.7-8-4.8-8-9V5Z"
          fill="#fff"
          stroke="#ef4444"
          strokeWidth="2.4"
        />
        <rect x="8.2" y="8.5" width="2.4" height="7" rx="1" fill="#ef4444" />
        <path d="M12.5 8.5h3.2v2.2h-1.2v4.8h-2V8.5Z" fill="#ef4444" />
      </svg>
      <strong style={{ color: "#0f172a", fontSize: "14.5px", letterSpacing: "-.02em" }}>
        InsuranceDekho
      </strong>
    </span>
  ),
  mobikwik: (
    <span className="p-brand" aria-label="MobiKwik">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#008cff" />
        <path d="M5.5 17V7h2.6l3.9 5.5L15.9 7h2.6v10h-2.4v-5.7L12 16.8 7.9 11.3V17H5.5Z" fill="#fff" />
      </svg>
      <strong style={{ color: "#0c2b59", fontSize: "15px", letterSpacing: "-.02em" }}>
        MobiKwik
      </strong>
    </span>
  ),
  cashfree: (
    <span className="p-brand" aria-label="Cashfree Payments">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <rect x="4" y="6" width="4" height="14" rx="1" fill="#f59e0b" />
        <path d="M9 4h11v3.6H12.6V10H19v3.4h-6.4V20H9V4Z" fill="#10b981" />
      </svg>
      <span className="p-stack">
        <strong style={{ color: "#1e1b4b", fontSize: "13px", lineHeight: 1.05 }}>
          Cashfree
        </strong>
        <strong style={{ color: "#1e1b4b", fontSize: "13px", lineHeight: 1.05 }}>
          Payments
        </strong>
      </span>
    </span>
  ),
  freecharge: (
    <span className="p-brand" aria-label="Freecharge">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#e87722" />
        <path d="M13.5 5.5 8 13h3.6l-1.1 5.5L16 11h-3.6l1.1-5.5Z" fill="#fff" />
      </svg>
      <strong
        style={{
          color: "#e87722",
          fontSize: "16px",
          fontStyle: "italic",
          letterSpacing: "-.03em",
        }}
      >
        freecharge
      </strong>
    </span>
  ),
  idfc: (
    <span className="p-brand" aria-label="IDFC FIRST Bank">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" fill="none" stroke="#9d1d27" strokeWidth="2.4" />
        <rect x="5" y="5.5" width="14" height="3" fill="#9d1d27" />
        <rect x="5" y="10.5" width="10" height="3" fill="#9d1d27" />
        <rect x="5" y="15.5" width="5" height="3" fill="#9d1d27" />
      </svg>
      <span className="p-stack">
        <strong style={{ color: "#9d1d27", fontSize: "12.5px", lineHeight: 1.05 }}>
          IDFC FIRST
        </strong>
        <strong style={{ color: "#9d1d27", fontSize: "12px", lineHeight: 1.05 }}>
          Bank
        </strong>
      </span>
    </span>
  ),
  dbs: (
    <span className="p-brand" aria-label="DBS Bank">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 1 15.2 4.8 19.8 4.2 19.2 8.8 23 12 19.2 15.2 19.8 19.8 15.2 19.2 12 23 8.8 19.2 4.2 19.8 4.8 15.2 1 12 4.8 8.8 4.2 4.2 8.8 4.8Z"
          fill="#ef1c25"
        />
        <path d="M8.5 8.5 12 12l3.5-3.5M8.5 15.5 12 12l3.5 3.5" stroke="#fff" strokeWidth="1.8" fill="none" />
      </svg>
      <strong
        style={{
          color: "#111827",
          fontSize: "18px",
          fontFamily: "Georgia, serif",
          letterSpacing: ".02em",
        }}
      >
        DBS
      </strong>
    </span>
  ),
  smc: (
    <span className="p-brand" aria-label="SMC Global Securities">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#1e3a8a" />
        <path d="M5 10c3-4 11-4 14 0-4 1-10 1-14 0Z" fill="#38bdf8" />
        <path d="M6 15c3.5 3.5 9.5 3.5 12 0-4-1-8-1-12 0Z" fill="#10b981" />
      </svg>
      <span className="p-stack">
        <strong style={{ color: "#1f2937", fontSize: "16px", lineHeight: 1 }}>smc</strong>
        <small style={{ color: "#6b7280", fontSize: "6px", letterSpacing: ".04em" }}>
          moneywise. be wise.
        </small>
      </span>
    </span>
  ),
  prabhu: (
    <span className="p-brand" aria-label="Indo Nepal Prabhu Money Transfer">
      <span
        style={{
          display: "inline-flex",
          flexDirection: "column",
          border: "1.5px solid #b91c1c",
          borderRadius: "2px",
          overflow: "hidden",
          lineHeight: 1.05,
        }}
      >
        <span
          style={{
            background: "#b91c1c",
            color: "#fff",
            fontSize: "10.5px",
            fontWeight: 800,
            fontStyle: "italic",
            padding: "2px 6px",
          }}
        >
          prabhu
        </span>
        <span
          style={{
            background: "#fff",
            color: "#334155",
            fontSize: "7.5px",
            fontWeight: 700,
            padding: "1.5px 5px",
          }}
        >
          Money Transfer
        </span>
      </span>
    </span>
  ),
  "axis-direct": (
    <span className="p-brand" aria-label="Axis Direct">
      <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
        <path d="M12 3 2 21h5.5l4.5-8.5L16.5 21H22L12 3Z" fill="#97144d" />
      </svg>
      <strong style={{ color: "#97144d", fontSize: "13px", letterSpacing: ".04em" }}>
        AXIS DIRECT
      </strong>
    </span>
  ),
  muthoot: (
    <span className="p-brand" aria-label="Muthoot Fincorp Limited">
      <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="3" fill="#0284c7" />
        <path d="M6 16V9h3v4h2V9h3v4h2V9h2v7h-3v-3h-2v3h-3v-3H8v3H6Z" fill="#fff" />
      </svg>
      <span className="p-stack">
        <strong style={{ color: "#0369a1", fontSize: "12px", lineHeight: 1.05 }}>
          muthoot
        </strong>
        <small style={{ color: "#0284c7", fontSize: "7px", fontWeight: 800, letterSpacing: ".06em" }}>
          FINCORP
        </small>
      </span>
    </span>
  ),
};

const partnerRows = [
  { items: partnerLogos.slice(0, 6), reverse: false },
  { items: partnerLogos.slice(6, 12), reverse: true },
  { items: partnerLogos.slice(12, 18), reverse: false },
] as const;

const COPIES = [0, 1, 2, 3] as const;

export function PartnersSection() {
  return (
    <section className="partners">
      <div className="wrap">
        <h2>
          Our <em>Partners</em>
        </h2>
        <div className="partners-rows">
          {partnerRows.map(({ items, reverse }, rowIndex) => (
            <div key={rowIndex} className="partners-strip">
              <div
                className={reverse ? "partners-track reverse" : "partners-track"}
              >
                {COPIES.map((copy) => (
                  <div
                    key={copy}
                    className="partners-group"
                    aria-hidden={copy > 0}
                  >
                    {items.map(({ name, slug, brand }) => (
                      <div key={`${copy}-${name}`} className="partner-item">
                        {slug ? (
                          <Image
                            alt={copy === 0 ? name : ""}
                            src={`/${slug}.png`}
                            width={144}
                            height={44}
                          />
                        ) : (
                          brand && BRAND_MARKS[brand]
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
