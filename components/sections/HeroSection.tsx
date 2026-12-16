"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  Fingerprint,
  GraduationCap,
  IndianRupee,
  Landmark,
  Pause,
  Play,
  ReceiptText,
  Send,
  ShieldCheck,
  Store,
  type LucideIcon,
} from "lucide-react";
import { useAppUI } from "@/components/providers/AppUIProvider";
import { HERO_SLIDE_INTERVAL_MS, heroSlides } from "@/data/hero";
import type { HeroIconKey } from "@/types";

const HERO_ICONS: Record<HeroIconKey, LucideIcon> = {
  landmark: Landmark,
  graduation: GraduationCap,
  store: Store,
  send: Send,
  fingerprint: Fingerprint,
  receipt: ReceiptText,
};

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const { showDetail, isModalOpen } = useAppUI();

  const currentSlide = heroSlides[index];
  const SlideIcon = HERO_ICONS[currentSlide.icon];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !isModalOpen()) {
        setIndex((i) => (i + 1) % heroSlides.length);
      }
    }, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [playing, isModalOpen]);

  return (
    <section className="hero">
      <div className="wrap split">
        <div className="intro">
          <div className="tag">
            <ShieldCheck size={18} /> Payments Made Simple
          </div>
          <div key={index} className="enter" aria-live={playing ? "off" : "polite"}>
            <h1>
              {currentSlide.title}
              <br />
              <em>{currentSlide.accent}</em>
            </h1>
            <p>{currentSlide.copy}</p>
            <div className="actions">
              <button
                className="btn"
                onClick={() =>
                  showDetail(
                    index
                      ? `${currentSlide.title} ${currentSlide.accent}`
                      : "QuickSettle Prime",
                    index ? currentSlide.copy : "App downloads are unavailable in this demo."
                  )
                }
              >
                {index ? "Learn More" : "Download Now"}
                {index ? <ArrowUpRight /> : <Download />}
              </button>
              <a href="#services">
                Explore Services <ArrowRight />
              </a>
            </div>
          </div>
          <div className="controls">
            <button
              aria-label="Previous slide"
              onClick={() => setIndex((index + heroSlides.length - 1) % heroSlides.length)}
            >
              <ArrowLeft />
              <ChevronLeft />
            </button>
            {heroSlides.map(({ title }, i) => (
              <button
                key={title}
                aria-label={title}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className="dot"
              />
            ))}
            <button
              aria-label="Next slide"
              onClick={() => setIndex((index + 1) % heroSlides.length)}
            >
              <ArrowRight />
              <ChevronRight />
            </button>
            <button
              aria-label={playing ? "Pause slides" : "Play slides"}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause /> : <Play />}
            </button>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div className="orbit" />
          <div className="disc" />
          {heroSlides.map(({ photo }, i) => (
            <Image
              key={photo}
              className={index === i ? "portrait selected" : "portrait"}
              src={`/${photo}.webp`}
              width={860}
              height={1100}
              unoptimized
              loading="eager"
              fetchPriority={i === 0 ? "high" : "low"}
              alt=""
            />
          ))}
          <span className="bank">
            <SlideIcon />
          </span>
          <span className="coin">
            <IndianRupee />
          </span>
          <span className="payment">
            <BadgeCheck />
            <b>
              {currentSlide.status}
              <small>{currentSlide.value}</small>
            </b>
          </span>
          <span className="secure">
            <ShieldCheck />
            {currentSlide.badge}
          </span>
        </div>
      </div>
    </section>
  );
}
