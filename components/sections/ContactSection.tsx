"use client";

import { ArrowUpRight } from "lucide-react";
import { useAppUI } from "@/components/providers/AppUIProvider";

export function ContactSection() {
  const { showDetail } = useAppUI();

  return (
    <section className="wrap extra" id="contact">
      <h2>
        Contact <em>Us</em>
      </h2>
      <p>Have a question about payments or merchant services? Find answers in our FAQs.</p>
      <button
        className="btn"
        onClick={() =>
          showDetail(
            "Demo support",
            "Can I make a payment?\nThis preview does not process transactions.\n\nWhere are merchant services?\nSelect Businesses under Our Services to view the merchant options."
          )
        }
      >
        View FAQs <ArrowUpRight size={19} />
      </button>
    </section>
  );
}
