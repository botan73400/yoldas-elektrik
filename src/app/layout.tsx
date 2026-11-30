
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Yoldaş Elektrik | Güneş Enerjisi Sistemleri",
  description:
    "Yoldaş Elektrik - Çatı GES, Arazi GES, Tarımsal Sulama ve Hibe Proje Danışmanlığı.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="flex min-h-screen flex-col bg-[#f8f8ef] text-green-950 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
