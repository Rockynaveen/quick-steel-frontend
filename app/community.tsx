"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight,
  Smartphone, MessagesSquare, Quote, Wallet, MapPin, Play, Pause
} from "lucide-react";

const stories = [
  ["Anita Rao", "Parent", "I paid both children’s school fees from home. Having the receipts on my phone saved me a second trip to the school office."],
  ["Vikram Shah", "Shop owner", "People used to ask me where the nearest ATM was. Now they can withdraw cash right here at my counter."],
  ["Meera Das", "Commuter", "I topped up my FASTag and paid the electricity bill while I was waiting for my bus."]
];

const articles = [
  {category:"Education", image:"education", title:"Five things to know about digital education payments", body:"1. Use the official school payment page.\n2. Match the student ID to the fee notice.\n3. Check the term and fee breakdown.\n4. Review any processing charge before paying.\n5. Save the receipt and transaction reference."},
  {category:"Small business", image:"business", title:"How businesses use loans to fund growth", body:"A shop might buy stock before a busy season, while a bakery might add a second oven to take more orders. In each case, the owner can compare the expected extra sales with the cost of borrowing and plan for slower months."},
  {category:"Personal finance", image:"credit", title:"Applying for a personal loan with a low credit score", body:"A credit score is one part of a loan application. Lenders may also review income, existing repayments and employment history. Eligibility and the cost of credit vary by lender."}
];

export function WhyChooseUs() {
  return <section id="why" className="wrap extra">
    <h2>Why <em>Choose Us?</em></h2>
    <div className="three">
      <article><Smartphone/><h3>One app for everyday bills</h3><p>Pay tuition, recharge a phone or top up your FASTag from the same app.</p></article>
      <article><MapPin/><h3>Banking close to home</h3><p>Visit a participating store to withdraw cash or check your balance with a merchant’s help.</p></article>
      <article><Wallet/><h3>More ways to serve customers</h3><p>Offer money transfers, bill payments and travel bookings at your existing counter.</p></article>
    </div>
  </section>;
}

function Testimonials() {
  const [{index, direction}, setSlide] = useState({index:0, direction:0});
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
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
  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setTimeout(() => move(1), 5000);
    return () => window.clearTimeout(timer);
  }, [playing, visible, index]);

  function move(step: number) {
    setSlide(current => ({
      index: (current.index + step + stories.length) % stories.length,
      direction: step
    }));
  }
  return (
    <section id="testimonials" ref={section} aria-label="Customer testimonials"
      aria-roledescription="carousel" onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <div className="wrap extra">
        <div>
          <h2>Customer <em>Testimonials</em></h2>
          <p>Sample stories for this demo</p>
          <div className="controls">
            <button aria-label="Previous testimonial" onClick={()=>move(-1)}><ArrowLeft/></button>
            {index+1} / {stories.length}
            <button aria-label="Next testimonial" onClick={()=>move(1)}><ArrowRight/></button>
            <button aria-label={playing ? "Pause testimonials" : "Play testimonials"}
              onClick={()=>setPlaying(current => !current)}>{playing ? <Pause/> : <Play/>}</button>
          </div>
        </div>
        <div className="story-window" aria-live={playing ? "off" : "polite"} aria-atomic="true"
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
          {playing && visible && <span key={"progress"+index} className="story-progress" aria-hidden="true"/>}
          <div key={index} className="story-track" data-direction={direction}>
            {stories.map(([name, role, quote], i) => (
              <figure key={name} aria-hidden={i !== index}
                style={{transform: `translateX(${i === index ? 0 : i === (index+1)%stories.length ? 105 : -105}%)`}}>
                <Quote aria-hidden="true"/>
                <blockquote>{quote}</blockquote>
                <figcaption><strong>{name}</strong> · {role}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Community({showDetail}:{showDetail:(title:string, body:string)=>void}) {
  return <>
    <Testimonials/>
    <section id="blogs" className="wrap extra">
      <div className="row"><h2>From the <em>Blog</em></h2>
      </div>
      <div className="three">{articles.map(({image,title,category,body})=>
        <button key={image} className="post" onClick={()=>showDetail(title,body)}>
          <div><Image src={"/blog-"+image+".webp"} alt="" fill sizes="(max-width: 780px) 91vw, (max-width: 1420px) 28vw, 380px"/></div>
          <span>{category}</span>
          <h3>{title}</h3>
          <span>Read article <ArrowUpRight size={18}/></span>
        </button>
      )}</div>
    </section>
    <section className="wrap extra" id="contact">
      <MessagesSquare aria-hidden="true"/>
      <div><h2>Contact <em>Us</em></h2>
        <p>Questions about QuickSettle payments or merchant services? Browse common questions about this demo.</p>
      </div>
      <button className="btn" onClick={()=>showDetail("Demo support","Can I make a payment?\nThis preview does not process transactions.\n\nWhere are merchant services?\nSelect Businesses under Our Services to view the merchant options.")}>View FAQs <ArrowUpRight size={19}/></button>
    </section>
  </>;
}
