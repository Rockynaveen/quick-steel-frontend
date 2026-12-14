import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata = {
  title: "QuickSettle | Digital Banking Services",
  description: "Explore QuickSettle Prime and banking services for businesses across India.",
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
