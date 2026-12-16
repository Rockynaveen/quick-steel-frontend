export const quickLinks = [
  { label: "About us", href: "#company" },
  { label: "Why choose us", href: "#why" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blogs" },
  { label: "Contact us", href: "#contact" },
] as const;

export const contactInfo = {
  addressLines: [
    "QuickSettle, 3rd Floor,",
    "42 Example Plaza, Madhapur,",
    "Hyderabad, Telangana 500081",
  ],
  email: "hello@quicksettle.example",
  phone: "+91 00000 00000",
  note: "Sample contact details",
} as const;
