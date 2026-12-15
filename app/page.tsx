"use client";

import {Community, WhyChooseUs} from "./community";
import Image from "next/image";
import {useEffect,useRef,useState} from "react";
import {GraduationCap,Send,Fingerprint,ReceiptText,Pause,Play} from "lucide-react";
import {ArrowRight, ArrowUpRight, ArrowLeft, Download, ShieldCheck, Landmark, IndianRupee, BadgeCheck, Menu, X, ChevronDown, ChevronLeft, ChevronRight, Store, UserRound, MapPin, Mail, Phone, ArrowUp} from "lucide-react";

const slides = [
  ["Digital Banking", "Services", "Our trusted financial services bring essential banking services to stores near you."],
  ["Education Fee", "Payment", "Pay school and college fees from your phone with QuickSettle Prime."],
  ["Business", "Loan", "Apply online for financing to grow your business."],
  ["Domestic Money", "Transfer", "Help customers send money to bank accounts across India."],
  ["Aadhaar Enabled", "Payments", "Use Aadhaar to check balances and withdraw cash at a nearby store."],
  ["Bill Payments", "& Recharges", "Manage household bills and mobile recharges in one place."]
];
const artwork = [
  ["portrait",Landmark,"Payment Successful","₹2,500.00","Secure Banking"],
  ["hero-education",GraduationCap,"Tuition Fees","Paid","Digital Receipt"],
  ["hero-business",Store,"Business Loan","Applied","Online Application"],
  ["hero-transfer",Send,"Money Sent","₹5,000.00","Secure Transfer"],
  ["hero-aadhaar",Fingerprint,"Balance Enquiry","Complete","Aadhaar Banking"],
  ["hero-bills",ReceiptText,"Electricity Bill","Paid","Digital Receipt"]
] as const;
type Service = [string,string,string];
const prime: Service[] = [
  ["Utility Bill Payments","utility-bill-payments","Pay electricity, water and mobile bills."],
  ["Education Fees","education-fee-payment","Cover tuition, transport and admission fees."],
  ["Travel Services","travel-services","Plan flights, bus trips and hotel stays."],
  ["Loans","loans","Explore personal and business financing."],
  ["Insurance","insurance-services","Find life, health, travel and motor cover."],
  ["Wealth Services","wealth-services","Explore equities and SIPs with Axis Securities."],
  ["FASTag","fastag","Order a tag or top up before a trip."],
  ["Municipal Tax","municipal-tax","Pay local taxes from your phone."]
];
const business: Service[] = [
  ["Money Transfer","domestic-money-transfer","Send funds to accounts across India."],
  ["Micro ATM","micro-atm","Offer cash withdrawals at your store."],
  ["Aadhaar Banking","aadhaar-enabled-payment-system","Check balances and provide cash with AePS."],
  ["Travel Services","travel-services","Book tickets and stays for customers."],
  ["Insurance","insurance-services","Help customers find insurance cover."],
  ["Utility Payments","utility-bill-payments","Collect bills and process recharges."],
  ["Credit Card Bills","credit-card-bill-payment","Accept credit card repayments."],
  ["PAN Card Services","pan-card-services","Assist walk-in customers with PAN applications."]
];
const partners = ["axis-bank","razorpay","airtel-payments-bank","rbl-bank","red-bus","bharat-connect"];

export default function Home(){
  const [index,slide] = useState(0);
  const [biz,switchTo] = useState(false);
  const [menu,toggle] = useState(false);
  const [open,dropdown] = useState("");
  const [title,accent,copy] = slides[index];
  const [,SlideIcon,status,value,badge] = artwork[index];
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing,setPlaying] = useState(true);
  useEffect(()=>{
    if (!playing) return;

    const timer = window.setInterval(()=>{
      if (!document.hidden && !dialog.current?.open) slide(i=>(i+1)%slides.length);
    },3000);
    return ()=>window.clearInterval(timer);
  },[playing,index]);

  const [detail, setDetail] = useState({title:"", body:""});
  function showDetail(title:string, body:string) {
    setDetail({title,body});
    dialog.current?.showModal();
  }
  const logo = <Image src="/logo.jpeg" alt="QuickSettle — Payments Made Simple" width={187} height={64}/>;
  return <div onClick={()=>dropdown("")} onKeyDown={e=>{if(e.key==="Escape"){dropdown("");toggle(false)}}}>
    <header><div className="wrap bar">
      <a href="#home">{logo}</a>
      <nav className={menu?"show":""} onClick={()=>toggle(false)}>
        <a href="#home" className="active">Home</a>
        {[prime,business].map((list,i)=>{
          const label=i?"Businesses":"Prime Customer";
          return <div className="group" key={label}>
            <button aria-expanded={open===label} onClick={e=>{e.stopPropagation();dropdown(open===label?"":label)}}>{label}<ChevronDown size={15}/></button>
            {open===label&&<div className="drop">
              <a href="#services" onClick={()=>switchTo(!!i)}>All services <ArrowRight size={16}/></a>
              {list.map(([name,path,description])=><button key={path} onClick={()=>showDetail(name,description)}>{name}</button>)}
            </div>}
          </div>
        })}
        <button onClick={()=>showDetail("Loans",prime[3][2])}>Loans</button>
        <a href="#company">Company</a>
        <a href="#contact">Contact Us</a>
      </nav>
      <button className="btn login" onClick={()=>showDetail("QuickSettle Login","Sign-in is unavailable in this demo. You can explore all services without an account.")}>Login <ArrowUpRight size={18}/></button>
      <button className="mobile" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button>
    </div></header>
    <main id="home">
      <section className="hero"><div className="wrap split">
        <div className="intro">
          <div className="tag"><ShieldCheck size={18}/> Payments Made Simple</div>
          <div key={index} className="enter" aria-live={playing?"off":"polite"}>
            <h1>{title}<br/><em>{accent}</em></h1>
            <p>{copy}</p>
            <div className="actions"><button className="btn" onClick={()=>showDetail(index ? title+" "+accent : "QuickSettle Prime",index ? copy : "App downloads are unavailable in this demo.")}>{index?"Learn More":"Download Now"}{index?<ArrowUpRight/>:<Download/>}</button>
            <a href="#services">Explore Services <ArrowRight/></a></div>
          </div>
          <div className="controls">
            <button aria-label="Previous slide" onClick={()=>slide((index+5)%6)}><ArrowLeft/><ChevronLeft/></button>
            {slides.map(([t],i)=><button key={t} aria-label={t} aria-pressed={i===index} onClick={()=>slide(i)} className="dot"/>)}
            <button aria-label="Next slide" onClick={()=>slide((index+1)%6)}><ArrowRight/><ChevronRight/></button>
            <button aria-label={playing?"Pause slides":"Play slides"} onClick={()=>setPlaying(!playing)}>{playing?<Pause/>:<Play/>}</button>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div className="orbit"/><div className="disc"/>
          {artwork.map(([photo],i)=><Image key={photo} className={index===i?"portrait selected":"portrait"}
            src={`/${photo}.webp`} width={860} height={1100} unoptimized loading="eager"
            fetchPriority={i===0?"high":"low"} alt=""/>)}
          <span className="bank"><SlideIcon/></span><span className="coin"><IndianRupee/></span>
          <span className="payment"><BadgeCheck/><b>{status}<small>{value}</small></b></span>
          <span className="secure"><ShieldCheck/>{badge}</span>
        </div>
      </div></section>
      <section id="services" className="services"><div className="wrap">
        <div className="row"><h2>Our <em>Services</em></h2>
          <div className="tabs">{["Prime Customer","Businesses"].map((name,i)=><button key={name} aria-pressed={biz===!!i} onClick={()=>switchTo(!!i)}>{i?<Store/>:<UserRound/>}{name}</button>)}</div>
        </div>
        <div className="grid" key={String(biz)}>{(biz?business:prime).map(([name,path,description],i)=>
          <button key={path} className="card" style={{animationDelay:i*55+"ms"}} onClick={()=>showDetail(name,description)}>
            <span className="service-art" aria-hidden="true">
              <span style={{backgroundPosition: (i%4)*100/3+"% "+(Math.floor(i/4)+(biz?2:0))*100/3+"%"}}/>
            </span>
            <ArrowUpRight aria-hidden="true"/>
            <h3>{name}</h3><p>{description}</p>
          </button>)}</div>
      </div></section>
      <WhyChooseUs/>
      <section id="company"><div className="wrap row"><div><h2>About <em>QuickSettle</em></h2>
        <p>QuickSettle brings everyday payments, travel bookings and banking services together for customers and local businesses.</p>
        <a href="#why">Why choose QuickSettle? <ArrowRight/></a></div>
        <div><h2>QuickSettle <em>Prime</em></h2><p>Pay bills, book travel and manage everyday payments with the QuickSettle Prime app.</p><a href="#services">Explore services <ArrowRight/></a></div>
      </div></section>
      <section className="partners"><div className="wrap"><h2>Our <em>Partners</em></h2><div className="partners-logos">{partners.map(name=><Image key={name} alt={name.replaceAll("-"," ")} src={"/"+name+".png"} width={144} height={64}/>)}</div></div></section>
      <Community showDetail={showDetail}/>
    </main>
    <dialog ref={dialog} aria-labelledby="detail-title" onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close()}}>
      <article>
        <button aria-label="Close details" onClick={()=>dialog.current?.close()}><X/></button>
        <h2 id="detail-title">{detail.title}</h2>
        <p>{detail.body}</p>
        <button className="btn" onClick={()=>dialog.current?.close()}>Back to QuickSettle</button>
      </article>
    </dialog>
    <footer>
      <div className="wrap foot-grid">
        <div className="identity">
          <a href="#home" className="foot-brand">{logo}</a>
          <p>Everyday payments and banking for individuals and local businesses.</p>
          <div className="socials">
            {[
              ["Facebook", <path key="fb" d="M14 22V13h3l.5-3.5H14V7c0-1 .4-1.7 1.9-1.7H18V2.2A24 24 0 0 0 15 2c-3 0-5 1.8-5 5v2.5H7V13h3v9z"/>],
              ["Instagram", <g key="ig" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/></g>],
              ["LinkedIn", <path key="in" d="M3 9h4v12H3zm2-6a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 3zm5 6h3.7v1.7C15 8 21 7.6 21 14v7h-4v-6.5c0-3.1-3.2-3.1-3.2 0V21H10z"/>],
              ["YouTube", <path key="yt" fillRule="evenodd" d="M2 8Q2 5 6 5h12q4 0 4 3v8q0 3-4 3H6q-4 0-4-3zm8 1v6l5-3z"/>]
            ].map(([name,icon])=><button key={String(name)} aria-label={String(name)}
              onClick={()=>showDetail(String(name),"Social profiles are not connected in this demo.")}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icon}</svg>
            </button>)}
          </div>
        </div>
        <div><h3>Quick links</h3>
          <a href="#company">About us</a><a href="#why">Why choose us</a>
          <a href="#testimonials">Testimonials</a><a href="#blogs">Blog</a><a href="#contact">Contact us</a>
        </div>
        {[prime,business].map((list,i)=><div key={i}>
          <h3>{i?"Businesses":"Prime Customer"}</h3>
          {list.map(([name,path,description])=><button key={path} onClick={()=>showDetail(name,description)}>{name}</button>)}
        </div>)}
        <div className="foot-contact"><h3>Get in touch</h3>
          <address>
            <span><MapPin/>QuickSettle, 3rd Floor,<br/>42 Example Plaza, Madhapur,<br/>Hyderabad, Telangana 500081</span>
            <span><Mail/>hello@quicksettle.example</span>
            <span><Phone/>+91 00000 00000</span>
            <small>Sample contact details</small>
          </address>
        </div>
      </div>
      <div className="wrap credits">
        <span>© 2026 QuickSettle. All rights reserved.</span>
        <span>Designed by <a href="https://sunseaz.com" target="_blank" rel="noopener noreferrer">Sunseaz <ArrowUpRight size={15}/></a></span>
        <a href="#home" className="back-top">Back to top <ArrowUp size={16}/></a>
      </div>
    </footer>
  </div>
}
