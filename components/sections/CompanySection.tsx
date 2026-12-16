import { ArrowRight } from "lucide-react";

export function CompanySection() {
  return (
    <section id="company">
      <div className="wrap row">
        <div>
          <h2>
            About <em>QuickSettle</em>
          </h2>
          <p>
            QuickSettle brings everyday payments, travel bookings and banking services together for
            customers and local businesses.
          </p>
          <a href="#why">
            Why choose QuickSettle? <ArrowRight />
          </a>
        </div>
        <div>
          <h2>
            QuickSettle <em>Prime</em>
          </h2>
          <p>
            Pay bills, book travel and manage everyday payments with the QuickSettle Prime app.
          </p>
          <a href="#services">
            Explore services <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
