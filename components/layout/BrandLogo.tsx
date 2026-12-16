import Image from "next/image";

export function BrandLogo() {
  return (
    <Image
      src="/logo.jpeg"
      alt="QuickSettle — Payments Made Simple"
      width={187}
      height={64}
    />
  );
}
