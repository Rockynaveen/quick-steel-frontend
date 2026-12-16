"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useAppUI } from "@/components/providers/AppUIProvider";
import { blogArticles } from "@/data/community";
import { useCardCarousel } from "@/hooks/useCardCarousel";

export function BlogSection() {
  const { showDetail } = useAppUI();
  const {
    sectionRef,
    trackRef,
    active,
    maxIndex,
    goTo,
    handleScroll,
    sectionInteractionProps,
  } = useCardCarousel({
    itemCount: blogArticles.length,
    itemSelector: ".post",
    intervalMs: 5500,
  });

  return (
    <section
      id="blogs"
      ref={sectionRef}
      className="extra"
      aria-label="Blog articles"
      aria-roledescription="carousel"
      {...sectionInteractionProps}
    >
      <div className="wrap">
        <div className="row">
          <h2>
            From the <em>Blog</em>
          </h2>
        </div>
        <div ref={trackRef} className="blog-track" onScroll={handleScroll}>
          {blogArticles.map(({ image, title, category, body }) => (
            <button key={image} className="post" onClick={() => showDetail(title, body)}>
              <Image
                src={`/blog-${image}-hd.jpg`}
                alt=""
                fill
                quality={95}
                sizes="(max-width: 780px) 95vw, (max-width: 1420px) 36vw, 520px"
              />
              <div className="post-content">
                <span className="post-cat">{category}</span>
                <h3>{title}</h3>
                <span className="post-cta">
                  Continue Reading <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
        {maxIndex > 0 && (
          <div className="controls carousel-dots">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                className="dot"
                aria-label={`Show blog slide ${i + 1}`}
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
