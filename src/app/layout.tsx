import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RentalHomes",
  description: "Buy • Rent • Sell properties",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#eef1f5] text-[#111827]">{children}</body>
    </html>
  );
}
