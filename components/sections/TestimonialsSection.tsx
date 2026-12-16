"use client";

import Image from "next/image";
import { testimonials } from "@/data/community";
import { useCardCarousel } from "@/hooks/useCardCarousel";

export function TestimonialsSection() {
  const {
    sectionRef,
    trackRef,
    active,
    maxIndex,
    goTo,
    handleScroll,
    sectionInteractionProps,
  } = useCardCarousel({
    itemCount: testimonials.length,
    itemSelector: ".story-card",
    intervalMs: 5000,
  });

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-label="Customer testimonials"
      aria-roledescription="carousel"
      {...sectionInteractionProps}
    >
      <div className="wrap extra">
        <div className="story-head">
          <h2>
            Customer <em>Testimonials</em>
          </h2>
          <p>Sample stories for this demo</p>
        </div>

        <div ref={trackRef} className="story-track" onScroll={handleScroll}>
          {testimonials.map(({ name, role, quote, tag, avatar, avatarPos }) => (
            <figure key={name} className="story-card">
              <div className="story-top">
                <svg
                  className="story-mark"
                  viewBox="0 0 64 48"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M25.2 21.8C25.2 13.7 29.8 7.6 36.2 4.1L33.4 0C22.4 5.4 16 14.4 16 25.4c0 9.1 5.4 15.6 13.2 15.6 6.8 0 11.8-4.9 11.8-11.5 0-6.2-4.7-11-11.1-11-1.7 0-3.3.4-4.7 1.3Zm27.6 0c0-8.1 4.6-14.2 11-17.7L61 0C50 5.4 43.6 14.4 43.6 25.4c0 9.1 5.4 15.6 13.2 15.6 6.8 0 11.8-4.9 11.8-11.5 0-6.2-4.7-11-11.1-11-1.7 0-3.3.4-4.7 1.3Z"
                    transform="translate(-16 3)"
                  />
                </svg>
                <span className="story-tag">{tag}</span>
              </div>

              <blockquote>{quote}</blockquote>

              <figcaption>
                <div className="story-avatar">
                  <Image
                    src={avatar}
                    alt={name}
                    fill
                    sizes="52px"
                    style={avatarPos ? { objectPosition: avatarPos } : undefined}
                  />
                </div>
                <div>
                  <strong>{name}</strong>
                  <span>{role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {maxIndex > 0 && (
          <div className="controls carousel-dots">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                className="dot"
                aria-label={`Show testimonial slide ${i + 1}`}
                aria-pressed={i === active}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
