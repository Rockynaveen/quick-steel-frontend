"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckSquare, ChevronDown } from "lucide-react";

const stories = [
  ["Anita Rao", "Parent", "I paid both children’s school fees from home. Having the receipts on my phone saved me a second trip to the school office.", "QuickSettle Prime", "/portrait.webp"],
  ["Vikram Shah", "Shop owner", "People used to ask me where the nearest ATM was. Now they can withdraw cash right here at my counter.", "QuickSettle Merchant", "/hero-business.webp"],
  ["Meera Das", "Commuter", "I topped up my FASTag and paid the electricity bill while I was waiting for my bus.", "QuickSettle Bills", "/hero-bills.webp"]
] as const;

const articles = [
  {category:"Education", image:"education", title:"Five things to know about digital education payments", body:"1. Use the official school payment page.\n2. Match the student ID to the fee notice.\n3. Check the term and fee breakdown.\n4. Review any processing charge before paying.\n5. Save the receipt and transaction reference."},
  {category:"Small business", image:"business", title:"How businesses use loans to fund growth", body:"A shop might buy stock before a busy season, while a bakery might add a second oven to take more orders. In each case, the owner can compare the expected extra sales with the cost of borrowing and plan for slower months."},
  {category:"Personal finance", image:"credit", title:"Applying for a personal loan with a low credit score", body:"A credit score is one part of a loan application. Lenders may also review income, existing repayments and employment history. Eligibility and the cost of credit vary by lender."},
  {category:"Travel · Aug. 18, 2026", image:"group-tour", title:"Planning a Group Tour in India? 10 Questions to Ask Before You Book a Travel Package", body:"1. What stays, meals and transfers are included?\n2. Are monument entry fees and local guides covered?\n3. What is the maximum group size and vehicle type?\n4. How flexible is the cancellation or reschedule policy?\n5. Can payments be tracked with digital receipts for everyone in the group?"},
  {category:"Travel · Aug. 14, 2026", image:"bali", title:"Bali Travel Guide: Best Travel Packages, Itinerary & Planning Tips", body:"Plan your stay around Ubud’s terraced hills and Seminyak or Uluwatu’s coast, check seasonal weather windows between April and October, and keep digital copies of flight, hotel and local transfer confirmations in one place."},
  {category:"Travel · Aug. 11, 2026", image:"vacation", title:"How to Plan the Perfect Vacation: Step-by-Step Travel Planning Guide with Flights, Hotels & Packages", body:"Start by setting your travel budget and dates, compare direct flight and bus connections alongside refundable hotel stays, and save all booking confirmations and travel insurance details before departure."}
];

const problems = [
  {
    title: "Lack of Digital Finance in Small Towns",
    body: "With micro ATMs & AePS, we’ve made advanced finance feel just like neighbourhood shopping.",
    image: "/blog-business.webp",
    bg: "#fff2e4",
    pos: "center 30%"
  },
  {
    title: "Fragmented Financial Services",
    body: "Individuals from rural areas often need to travel to different towns for their banking and financial needs.",
    image: "/hero-aadhaar.webp",
    bg: "linear-gradient(135deg, #fff1e2, #ffd6b0)",
    pos: "center 10%"
  },
  {
    title: "No Access to Investment Options",
    body: "There are limited wealth-building products available in small towns and rural regions.",
    image: "/blog-credit.webp",
    bg: "#eef4ff",
    pos: "center 40%"
  },
  {
    title: "Limited Income Opportunities for Local Shops",
    body: "Local merchants not only deal with thin profit margins but also have limited income opportunities.",
    image: "/blog-business-hd.jpg",
    bg: "#fff2e4",
    pos: "center 22%"
  }
] as const;

const solutions = [
  {
    title: "Empowering Merchants with Tech",
    body: "Equip local stores with simple digital tools to offer AePS cash withdrawals, micro ATMs, bill payments, and money transfers.",
    image: "/blog-business-hd.jpg",
    pos: "center 20%"
  },
  {
    title: "Fast, Safe, Reliable Platform",
    body: "Complete everyday transactions with instant digital receipts, clear confirmation statuses, and dependable support.",
    image: "/support.webp",
    pos: "70% 20%"
  },
  {
    title: "Range of Services in One Place",
    body: "Access utility bills, education fees, travel bookings, loans, insurance, and merchant banking from a single unified platform.",
    image: "/blog-credit-hd.jpg",
    pos: "center 35%"
  },
  {
    title: "App Designed for Everyone",
    body: "Clean, intuitive workflows built so both first-time smartphone users and busy local shopkeepers can transact effortlessly.",
    image: "/blog-education-hd.jpg",
    pos: "center 20%"
  }
] as const;

export function WhyChooseUs() {
  const [openProblem, setOpenProblem] = useState<number | null>(null);
  const [activeSolution, setActiveSolution] = useState<number>(0);

  return (
    <section id="why" className="extra">
      <div className="wrap">
        <div className="why-head">
          <h2>Why <em>Choose Us</em></h2>
          <p>QuickSettle is solving everyday financial problems with simple, local-first banking and payment services—empowering merchants and bringing convenience to communities.</p>
        </div>

        <h3 className="why-sub">What Problems Do We Solve</h3>
        <div className="problems-grid">
          {problems.map(({title, body, image, bg, pos}, i) => (
            <button
              key={title}
              type="button"
              className={openProblem === i ? "problem-card open" : "problem-card"}
              aria-expanded={openProblem === i}
              style={{background: bg}}
              onClick={() => setOpenProblem(curr => curr === i ? null : i)}
            >
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 23vw"
                style={{objectPosition: pos}}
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
            {solutions.map(({title, body}, i) => {
              const expanded = activeSolution === i;
              return (
                <div key={title} className={expanded ? "solve-item open" : "solve-item"}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setActiveSolution(i)}
                  >
                    <CheckSquare size={20} aria-hidden="true"/>
                    <span>{title}</span>
                    <ChevronDown size={19} aria-hidden="true"/>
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
              style={{objectPosition: solutions[activeSolution].pos}}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [{index, direction}, setSlide] = useState({index:0, direction:0});
  const [visible, setVisible] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);
  const section = useRef<HTMLElement>(null);
  const touch = useRef<{x:number; y:number} | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(section.current!);
    return () => {
      observer.disconnect();
    };
  }, []);
  const move = useCallback((step: number) => {
    setSlide(current => ({
      index: (current.index + step + stories.length) % stories.length,
      direction: step
    }));
  }, []);

  const jumpTo = useCallback((target: number) => {
    setSlide(current => ({
      index: target,
      direction: target >= current.index ? 1 : -1
    }));
  }, []);

  useEffect(() => {
    if (!visible || pausedByUser) return;
    const timer = window.setTimeout(() => move(1), 5000);
    return () => window.clearTimeout(timer);
  }, [visible, pausedByUser, index, move]);

  return (
    <section id="testimonials" ref={section} aria-label="Customer testimonials"
      aria-roledescription="carousel"
      onMouseEnter={() => setPausedByUser(true)}
      onMouseLeave={() => setPausedByUser(false)}
      onFocusCapture={() => setPausedByUser(true)}
      onBlurCapture={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPausedByUser(false);
      }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <div className="wrap extra">
        <div className="story-head">
          <h2>Customer <em>Testimonials</em></h2>
          <p>Sample stories for this demo</p>
        </div>
        <div className="story-window" aria-live={pausedByUser ? "polite" : "off"} aria-atomic="true"
          onTouchStart={({touches}) => {
            touch.current = touches.length === 1 ? {x:touches[0].clientX, y:touches[0].clientY} : null;
          }}
          onTouchCancel={() => {touch.current = null}}
          onTouchEnd={({changedTouches}) => {
            if (!touch.current) return;
            const dx = changedTouches[0].clientX - touch.current.x;
            const dy = changedTouches[0].clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          }}>
          {visible && !pausedByUser && <span key={"progress"+index} className="story-progress" aria-hidden="true"/>}
          <div key={index} className="story-track" data-direction={direction}>
            {stories.map(([name, role, quote, tag, avatar], i) => (
              <figure key={name} aria-hidden={i !== index}
                style={{transform: `translateX(${i === index ? 0 : i === (index+1)%stories.length ? 105 : -105}%)`}}>
                <svg className="story-mark" viewBox="0 0 64 48" fill="currentColor" aria-hidden="true">
                  <path d="M25.2 21.8C25.2 13.7 29.8 7.6 36.2 4.1L33.4 0C22.4 5.4 16 14.4 16 25.4c0 9.1 5.4 15.6 13.2 15.6 6.8 0 11.8-4.9 11.8-11.5 0-6.2-4.7-11-11.1-11-1.7 0-3.3.4-4.7 1.3Zm27.6 0c0-8.1 4.6-14.2 11-17.7L61 0C50 5.4 43.6 14.4 43.6 25.4c0 9.1 5.4 15.6 13.2 15.6 6.8 0 11.8-4.9 11.8-11.5 0-6.2-4.7-11-11.1-11-1.7 0-3.3.4-4.7 1.3Z" transform="translate(-16 3)"/>
                </svg>
                <div className="story-copy">
                  <blockquote>{quote}</blockquote>
                  <figcaption><strong>{name}</strong> <span aria-hidden="true">|</span> <span>{role}</span></figcaption>
                  <span className="story-tag">{tag}</span>
                </div>
                <div className="story-avatar">
                  <Image src={avatar} alt={name} fill sizes="220px"/>
                </div>
              </figure>
            ))}
          </div>
        </div>
        <div className="controls carousel-dots">
          {stories.map(([name], i) => (
            <button key={name} className="dot" aria-label={`Show testimonial ${i + 1}`}
              aria-pressed={i === index} onClick={() => jumpTo(i)}/>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogSection({showDetail}:{showDetail:(title:string, body:string)=>void}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [maxIndex, setMaxIndex] = useState(Math.max(0, articles.length - 3));
  const [visible, setVisible] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);

  function getMetrics() {
    const track = trackRef.current;
    if (!track) return null;
    const card = track.querySelector<HTMLElement>(".post");
    if (!card) return null;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const step = card.offsetWidth + gap;
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
    const max = Math.max(0, articles.length - perView);
    return { track, step, max };
  }

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(section);
    const updateBounds = () => {
      const m = getMetrics();
      if (!m) return;
      setMaxIndex(m.max);
      setActive(curr => Math.min(curr, m.max));
    };
    updateBounds();
    const resizeObserver = new ResizeObserver(updateBounds);
    resizeObserver.observe(track);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const m = getMetrics();
    if (!m) return;
    const next = index > m.max ? 0 : index < 0 ? m.max : index;
    setActive(next);
    m.track.scrollTo({ left: next * m.step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!visible || pausedByUser || maxIndex === 0) return;
    const timer = window.setTimeout(() => goTo(active + 1), 5500);
    return () => window.clearTimeout(timer);
  }, [visible, pausedByUser, active, maxIndex, goTo]);

  function handleScroll() {
    const m = getMetrics();
    if (!m || m.step <= 0) return;
    const idx = Math.max(0, Math.min(m.max, Math.round(m.track.scrollLeft / m.step)));
    setActive(idx);
  }

  return (
    <section id="blogs" ref={sectionRef} className="extra"
      aria-label="Blog articles" aria-roledescription="carousel"
      onMouseEnter={() => setPausedByUser(true)}
      onMouseLeave={() => setPausedByUser(false)}
      onFocusCapture={() => setPausedByUser(true)}
      onBlurCapture={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPausedByUser(false);
      }}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") goTo(active - 1);
        if (e.key === "ArrowRight") goTo(active + 1);
      }}>
      <div className="wrap">
        <div className="row">
          <h2>From the <em>Blog</em></h2>
        </div>
        <div ref={trackRef} className="blog-track" onScroll={handleScroll}>
          {articles.map(({image,title,category,body})=>
            <button key={image} className="post" onClick={()=>showDetail(title,body)}>
              <Image src={"/blog-"+image+"-hd.jpg"} alt="" fill quality={95} sizes="(max-width: 780px) 95vw, (max-width: 1420px) 36vw, 520px"/>
              <div className="post-content">
                <span className="post-cat">{category}</span>
                <h3>{title}</h3>
                <span className="post-cta">Continue Reading <ArrowUpRight size={17} aria-hidden="true"/></span>
              </div>
            </button>
          )}
        </div>
        {maxIndex > 0 && (
          <div className="controls carousel-dots">
            {Array.from({length: maxIndex + 1}, (_, i) => (
              <button key={i} className="dot" aria-label={`Show blog slide ${i + 1}`}
                aria-pressed={i === active} onClick={() => goTo(i)}/>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Community({showDetail}:{showDetail:(title:string, body:string)=>void}) {
  return <>
    <Testimonials/>
    <BlogSection showDetail={showDetail}/>
    <section className="wrap extra" id="contact">
      <h2>Contact <em>Us</em></h2>
      <p>Have a question about payments or merchant services? Find answers in our FAQs.</p>
      <button className="btn" onClick={()=>showDetail("Demo support","Can I make a payment?\nThis preview does not process transactions.\n\nWhere are merchant services?\nSelect Businesses under Our Services to view the merchant options.")}>View FAQs <ArrowUpRight size={19}/></button>
    </section>
  </>;
}
