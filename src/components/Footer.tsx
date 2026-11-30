
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Hakkımızda", href: "/hakkimizda" },
  { name: "Hizmetlerimiz", href: "/hizmetlerimiz" },
  { name: "Projelerimiz", href: "/projelerimiz" },
  { name: "Hibe Danışmanlığı", href: "/hibe-danismanligi" },
  { name: "İletişim", href: "/iletisim" },
];

const whatsappLink = "https://wa.me/905445857270";

export default function Footer() {
  return (
    <footer className="bg-[#102c20] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-16 lg:py-20">
        <div>
          <Link
            href="/"
            className="inline-flex rounded-2xl bg-[#f8f8ef] p-3 transition hover:scale-[1.02]"
          >
            <Image
              src="/logo.png"
              alt="Yoldaş Elektrik"
              width={520}
              height={180}
              unoptimized
              className="h-auto w-64 max-w-full object-contain"
            />
          </Link>

          <p className="mt-7 max-w-sm text-sm leading-8 text-white/65">
            Güneş enerjisi sistemleri, tarımsal sulama ve proje danışmanlığı
            alanlarında ihtiyaçlarınıza uygun çözümler sunuyoruz.
          </p>

          <div className="mt-7 flex items-center gap-3">
            <span className="h-1 w-10 rounded-full bg-orange-500" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              Yoldaş Elektrik · Silopi
            </span>
          </div>
        </div>

        <div>
          <h3 className="mb-7 text-lg font-extrabold">
            Hızlı Bağlantılar
          </h3>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:translate-x-1 hover:text-orange-400"
                >
                  <span className="text-orange-500">→</span>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-7 text-lg font-extrabold">
            İletişim Bilgileri
          </h3>

          <div className="space-y-6">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-400">
                WhatsApp
              </p>
              <p className="text-sm leading-7 text-white/65">
                Projeniz hakkında bilgi almak ve bizimle iletişime geçmek için
                WhatsApp üzerinden mesaj gönderebilirsiniz.
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-400">
                Adres
              </p>
              <p className="text-sm leading-7 text-white/65">
                Ortaköy yolu, polis karakolu aşağısı
                <br />
                Silopi / Şırnak
              </p>
            </div>

            <Link
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-orange-500 px-7 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-orange-600"
            >
              WhatsApp'tan Yazın →
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 Yoldaş Elektrik. Tüm hakları saklıdır.</p>
          <p>Geleceğin enerjisi, güneşin gücüyle.</p>
        </div>
      </div>
    </footer>
  );
}
