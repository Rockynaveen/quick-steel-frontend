"use client";

import { ArrowUpRight, Store, UserRound } from "lucide-react";
import { useAppUI } from "@/components/providers/AppUIProvider";
import { businessServices, primeServices } from "@/data/services";

export function ServicesSection() {
  const { showDetail, serviceTab, setServiceTab } = useAppUI();
  const isBusiness = serviceTab === "businesses";
  const items = isBusiness ? businessServices : primeServices;

  return (
    <section id="services" className="services">
      <div className="wrap">
        <div className="row">
          <h2>
            Our <em>Services</em>
          </h2>
          <div className="tabs">
            {(["prime", "businesses"] as const).map((tabKey) => {
              const biz = tabKey === "businesses";
              return (
                <button
                  key={tabKey}
                  aria-pressed={serviceTab === tabKey}
                  onClick={() => setServiceTab(tabKey)}
                >
                  {biz ? <Store /> : <UserRound />}
                  {biz ? "Businesses" : "Prime Customer"}
                </button>
              );
            })}
          </div>
        </div>
        <div className="grid" key={serviceTab}>
          {items.map(({ name, slug, description }, i) => (
            <button
              key={slug}
              className="card"
              style={{ animationDelay: `${i * 55}ms` }}
              onClick={() => showDetail(name, description)}
            >
              <span className="service-art" aria-hidden="true">
                <span
                  style={{
                    backgroundPosition: `${((i % 4) * 100) / 3}% ${((Math.floor(i / 4) + (isBusiness ? 2 : 0)) * 100) / 3}%`,
                  }}
                />
              </span>
              <ArrowUpRight aria-hidden="true" />
              <h3>{name}</h3>
              <p>{description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
