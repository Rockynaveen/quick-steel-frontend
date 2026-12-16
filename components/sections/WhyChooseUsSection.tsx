"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckSquare, ChevronDown } from "lucide-react";
import { problems, solutions } from "@/data/community";

export function WhyChooseUsSection() {
  const [openProblem, setOpenProblem] = useState<number | null>(null);
  const [activeSolution, setActiveSolution] = useState<number>(0);

  return (
    <section id="why" className="extra">
      <div className="wrap">
        <div className="why-head">
          <h2>
            Why <em>Choose Us</em>
          </h2>
          <p>
            QuickSettle is solving everyday financial problems with simple, local-first banking
            and payment services—empowering merchants and bringing convenience to communities.
          </p>
        </div>

        <h3 className="why-sub">What Problems Do We Solve</h3>
        <div className="problems-grid">
          {problems.map(({ title, body, image, bg, pos }, i) => (
            <button
              key={title}
              type="button"
              className={openProblem === i ? "problem-card open" : "problem-card"}
              aria-expanded={openProblem === i}
              style={{ background: bg }}
              onClick={() => setOpenProblem((curr) => (curr === i ? null : i))}
            >
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 23vw"
                style={{ objectPosition: pos }}
              />
              <div className="problem-overlay">
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            </button>
          ))}
        </div>

        <h3 className="why-sub">How We Solve It</h3>
        <div className="solve-box">
          <div className="solve-list">
            {solutions.map(({ title, body }, i) => {
              const expanded = activeSolution === i;
              return (
                <div key={title} className={expanded ? "solve-item open" : "solve-item"}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setActiveSolution(i)}
                  >
                    <CheckSquare size={20} aria-hidden="true" />
                    <span>{title}</span>
                    <ChevronDown size={19} aria-hidden="true" />
                  </button>
                  {expanded && <p>{body}</p>}
                </div>
              );
            })}
          </div>
          <div className="solve-media">
            <Image
              key={solutions[activeSolution].image}
              src={solutions[activeSolution].image}
              alt={solutions[activeSolution].title}
              fill
              sizes="(max-width: 900px) 92vw, 42vw"
              style={{ objectPosition: solutions[activeSolution].pos }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
