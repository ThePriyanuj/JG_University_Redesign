import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JG University ~ Best MBA, BBA, MCA, BCA, MSC (IT), B.Com and M.com Courses in Ahmedabad",
  description: "JG University is one of the best Commerce and MBA College in Ahmedabad, Gujarat.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans text-gray-900 bg-white">
        {children}
      </body>
    </html>
  );
}
