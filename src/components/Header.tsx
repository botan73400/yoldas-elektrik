
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Hakkımızda", href: "/hakkimizda" },
  { name: "Hizmetlerimiz", href: "/hizmetlerimiz" },
  { name: "Projelerimiz", href: "/projelerimiz" },
  { name: "Hibe Danışmanlığı", href: "/hibe-danismanligi" },
  { name: "İletişim", href: "/iletisim" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-green-900/10 bg-[#f8f8ef]/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center"
        >
          <Image
            src="/logo.png"
            alt="Yoldaş Elektrik"
            width={520}
            height={180}
            priority
            unoptimized
            className="block h-auto w-[220px] object-contain sm:w-[260px] lg:w-[280px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-3 text-sm font-bold transition ${
                  active
                    ? "bg-green-900/10 text-green-900"
                    : "text-green-950/75 hover:bg-green-900/5 hover:text-orange-600"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:block">
          <Link
            href="https://wa.me/905445857270"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-green-800 px-6 py-3 font-bold text-white shadow-md transition hover:bg-green-700"
          >
            WhatsApp ↗
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-green-900/15 bg-white text-2xl text-green-950 xl:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-green-900/10 bg-[#f8f8ef] px-4 pb-6 pt-3 shadow-xl sm:px-6 xl:hidden">
          <nav className="mx-auto max-w-7xl">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`mb-1 flex justify-between rounded-xl px-4 py-4 font-bold ${
                  pathname === link.href
                    ? "bg-green-900 text-white"
                    : "text-green-950 hover:bg-green-100"
                }`}
              >
                {link.name}
                <span>→</span>
              </Link>
            ))}

            <Link
              href="https://wa.me/905445857270"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-4 block rounded-full bg-green-800 px-6 py-4 text-center font-bold text-white"
            >
              WhatsApp Üzerinden İletişim ↗
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
