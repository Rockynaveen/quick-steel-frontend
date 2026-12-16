import type { BlogArticle, ProblemItem, SolutionItem, TestimonialItem } from "@/types";

export const problems: ProblemItem[] = [
  {
    title: "Lack of Digital Finance in Small Towns",
    body: "With micro ATMs & AePS, we’ve made advanced finance feel just like neighbourhood shopping.",
    image: "/blog-business.webp",
    bg: "#fff2e4",
    pos: "center 30%",
  },
  {
    title: "Fragmented Financial Services",
    body: "Individuals from rural areas often need to travel to different towns for their banking and financial needs.",
    image: "/hero-aadhaar.webp",
    bg: "linear-gradient(135deg, #fff1e2, #ffd6b0)",
    pos: "center 10%",
  },
  {
    title: "No Access to Investment Options",
    body: "There are limited wealth-building products available in small towns and rural regions.",
    image: "/blog-credit.webp",
    bg: "#eef4ff",
    pos: "center 40%",
  },
  {
    title: "Limited Income Opportunities for Local Shops",
    body: "Local merchants not only deal with thin profit margins but also have limited income opportunities.",
    image: "/blog-business-hd.jpg",
    bg: "#fff2e4",
    pos: "center 22%",
  },
];

export const solutions: SolutionItem[] = [
  {
    title: "Empowering Merchants with Tech",
    body: "Equip local stores with simple digital tools to offer AePS cash withdrawals, micro ATMs, bill payments, and money transfers.",
    image: "/blog-business-hd.jpg",
    pos: "center 20%",
  },
  {
    title: "Fast, Safe, Reliable Platform",
    body: "Complete everyday transactions with instant digital receipts, clear confirmation statuses, and dependable support.",
    image: "/support.webp",
    pos: "70% 20%",
  },
  {
    title: "Range of Services in One Place",
    body: "Access utility bills, education fees, travel bookings, loans, insurance, and merchant banking from a single unified platform.",
    image: "/blog-credit-hd.jpg",
    pos: "center 35%",
  },
  {
    title: "App Designed for Everyone",
    body: "Clean, intuitive workflows built so both first-time smartphone users and busy local shopkeepers can transact effortlessly.",
    image: "/blog-education-hd.jpg",
    pos: "center 20%",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Anita Rao",
    role: "Parent",
    quote: "I paid both children’s school fees from home. Having the receipts on my phone saved me a second trip to the school office.",
    tag: "QuickSettle Prime",
    avatar: "/portrait.webp",
  },
  {
    name: "Vikram Shah",
    role: "Shop owner",
    quote: "People used to ask me where the nearest ATM was. Now they can withdraw cash right here at my counter.",
    tag: "QuickSettle Merchant",
    avatar: "/hero-business.webp",
  },
  {
    name: "Meera Das",
    role: "Commuter",
    quote: "I topped up my FASTag and paid the electricity bill while I was waiting for my bus.",
    tag: "QuickSettle Bills",
    avatar: "/hero-bills.webp",
  },
  {
    name: "Anjali Mehra",
    role: "Prime Customer",
    quote: "QuickSettle Prime app is one of the most convenient and reliable payment apps. I also like that I can recharge my phone, pay bills, and manage different payments all in one place. Highly recommended!",
    tag: "QuickSettle Prime",
    avatar: "/support.webp",
    avatarPos: "80% 15%",
  },
  {
    name: "Hemant Kohli",
    role: "Prime Customer",
    quote: "This app is very user friendly. It offers all utility services and loan options in one place making everything accessible in a single step. Truly an awesome app.",
    tag: "QuickSettle Prime",
    avatar: "/hero-transfer.webp",
  },
  {
    name: "Arif Sumra",
    role: "Prime Customer",
    quote: "QuickSettle Prime app bahut hi fast aur reliable hai. Iska interface use karne mein bahut aasaan hai aur transactions smoothly ho jati hain.",
    tag: "QuickSettle Prime",
    avatar: "/blog-business-hd.jpg",
  },
];

export const blogArticles: BlogArticle[] = [
  {
    category: "Education",
    image: "education",
    title: "Five things to know about digital education payments",
    body: "1. Use the official school payment page.\n2. Match the student ID to the fee notice.\n3. Check the term and fee breakdown.\n4. Review any processing charge before paying.\n5. Save the receipt and transaction reference.",
  },
  {
    category: "Small business",
    image: "business",
    title: "How businesses use loans to fund growth",
    body: "A shop might buy stock before a busy season, while a bakery might add a second oven to take more orders. In each case, the owner can compare the expected extra sales with the cost of borrowing and plan for slower months.",
  },
  {
    category: "Personal finance",
    image: "credit",
    title: "Applying for a personal loan with a low credit score",
    body: "A credit score is one part of a loan application. Lenders may also review income, existing repayments and employment history. Eligibility and the cost of credit vary by lender.",
  },
  {
    category: "Travel · Aug. 18, 2026",
    image: "group-tour",
    title: "Planning a Group Tour in India? 10 Questions to Ask Before You Book a Travel Package",
    body: "1. What stays, meals and transfers are included?\n2. Are monument entry fees and local guides covered?\n3. What is the maximum group size and vehicle type?\n4. How flexible is the cancellation or reschedule policy?\n5. Can payments be tracked with digital receipts for everyone in the group?",
  },
  {
    category: "Travel · Aug. 14, 2026",
    image: "bali",
    title: "Bali Travel Guide: Best Travel Packages, Itinerary & Planning Tips",
    body: "Plan your stay around Ubud’s terraced hills and Seminyak or Uluwatu’s coast, check seasonal weather windows between April and October, and keep digital copies of flight, hotel and local transfer confirmations in one place.",
  },
  {
    category: "Travel · Aug. 11, 2026",
    image: "vacation",
    title: "How to Plan the Perfect Vacation: Step-by-Step Travel Planning Guide with Flights, Hotels & Packages",
    body: "Start by setting your travel budget and dates, compare direct flight and bus connections alongside refundable hotel stays, and save all booking confirmations and travel insurance details before departure.",
  },
];
