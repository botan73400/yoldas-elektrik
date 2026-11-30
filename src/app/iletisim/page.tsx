
import Link from "next/link";

const whatsappLink = "https://wa.me/905445857270";

const contactItems = [
  {
    icon: "💬",
    label: "WhatsApp",
    value: "WhatsApp üzerinden bize yazın",
    href: whatsappLink,
  },
  {
    icon: "📍",
    label: "Adres",
    value: "Ortaköy yolu, polis karakolu aşağısı, Silopi / Şırnak",
    href: "https://www.google.com/maps/search/?api=1&query=Ortak%C3%B6y+yolu+Silopi+%C5%9E%C4%B1rnak",
  },
];

export default function Iletisim() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#103b29]">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1800')",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#082719] via-[#103b29]/90 to-[#103b29]/60" />

        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <p className="mb-5 font-bold uppercase tracking-[0.3em] text-orange-400">
            Yoldaş Elektrik
          </p>

          <h1 className="max-w-3xl text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Projenizi birlikte hayata geçirelim.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80">
            Güneş enerjisi yatırımlarınız, tarımsal sulama çözümleriniz ve
            danışmanlık hizmetlerimiz hakkında bizimle görüşebilirsiniz.
          </p>

          <Link
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex rounded-full bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
          >
            WhatsApp ile Görüşün →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="mb-3 font-bold uppercase tracking-[0.2em] text-orange-500">
              İletişim Bilgileri
            </p>

            <h2 className="text-4xl font-extrabold leading-tight text-green-950 md:text-5xl">
              Size yardımcı olmaya hazırız.
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              İhtiyacınızı ve projenizi anlatın. Hizmetlerimiz hakkında
              bilgi almak için bizimle iletişime geçin.
            </p>

            <div className="mt-9 space-y-4">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-5 rounded-3xl border border-green-900/10 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-2xl">
                    {item.icon}
                  </span>

                  <span>
                    <span className="block text-sm font-medium text-gray-500">
                      {item.label}
                    </span>
                    <span className="mt-1 block font-bold leading-7 text-green-950 transition group-hover:text-orange-600">
                      {item.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-4 rounded-3xl bg-green-950 p-7 text-white">
              <p className="text-sm font-semibold text-green-200">
                Hızlı iletişim
              </p>
              <h3 className="mt-2 text-2xl font-extrabold">
                WhatsApp üzerinden bize yazın.
              </h3>
              <p className="mt-3 text-sm leading-6 text-green-100/80">
                Projeniz hakkında ilk bilgileri paylaşabilirsiniz.
              </p>

              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-full bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-orange-600"
              >
                Mesaj Gönder →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="h-full min-h-[450px] overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
              <iframe
                title="Yoldaş Elektrik - Silopi konumu"
                src="https://www.google.com/maps?q=Silopi%2C%20%C5%9E%C4%B1rnak&output=embed"
                className="h-[450px] w-full md:h-full md:min-h-[550px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Harita Silopi genel konumunu göstermektedir. Açık adres için
              yukarıdaki adres bağlantısını kullanabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#dce8d8] px-6 py-20 text-center">
        <p className="mb-4 font-bold uppercase tracking-widest text-orange-600">
          Yoldaş Elektrik
        </p>

        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight text-green-950 md:text-5xl">
          Enerjinizi geleceğe taşıyacak çözümleri konuşalım.
        </h2>

        <Link
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-full bg-green-900 px-8 py-4 font-bold text-white transition hover:bg-green-800"
        >
          WhatsApp'tan Bize Ulaşın →
        </Link>
      </section>
    </>
  );
}
