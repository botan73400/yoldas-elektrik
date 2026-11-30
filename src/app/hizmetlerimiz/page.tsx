
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Çatı GES",
    subtitle: "Çatılardan temiz enerji üretimi",
    description:
      "Konut, ticari işletme ve sanayi yapılarının çatı alanlarına yönelik güneş enerjisi sistemi çözümleri.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1400",
    tag: "GÜNEŞ ENERJİSİ",
  },
  {
    number: "02",
    title: "Arazi GES",
    subtitle: "Geniş alanlarda güneş enerjisi",
    description:
      "Arazi üzerine kurulacak güneş enerjisi sistemleri için proje planlama ve teknik çözümler.",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1400",
    tag: "ARAZİ PROJELERİ",
  },
  {
    number: "03",
    title: "Tarımsal Sulama",
    subtitle: "Tarımda enerji çözümleri",
    description:
      "Tarımsal sulama ihtiyaçlarına yönelik güneş enerjisi destekli sistem çözümleri.",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1400",
    tag: "TARIMSAL ÇÖZÜMLER",
  },
  {
    number: "04",
    title: "Hibe Proje Danışmanlığı",
    subtitle: "Projeniz için destek araştırması",
    description:
      "Uygun olabilecek hibe ve destek programlarının araştırılması ve proje hazırlık süreçlerinde danışmanlık.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1400",
    tag: "PROJE DANIŞMANLIĞI",
  },
];

export default function Hizmetlerimiz() {
  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="relative flex min-h-[470px] items-center overflow-hidden bg-green-950">
        <Image
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=2000"
          alt="Güneş enerjisi panelleri"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-950/80 to-green-950/35" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28">
          <p className="mb-6 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.22em] text-orange-400">
            <span className="h-[2px] w-10 bg-orange-500" />
            YOLDAŞ ELEKTRİK
          </p>

          <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-white md:text-7xl">
            Hizmetlerimiz
            <span className="mt-2 block text-orange-400">
              Enerjiye değer katıyoruz.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80">
            Güneş enerjisi, tarımsal sulama ve proje danışmanlığı
            alanlarındaki çözümlerimizi keşfedin.
          </p>

          <div className="mt-9 flex gap-3 text-sm font-semibold text-white/70">
            <Link href="/" className="hover:text-orange-400">
              Ana Sayfa
            </Link>
            <span className="text-orange-400">/</span>
            <span className="text-white">Hizmetlerimiz</span>
          </div>
        </div>
      </section>

      {/* HİZMET TANITIMI */}
      <section className="bg-[#f8f8ef] px-6 py-24 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 max-w-3xl">
            <p className="mb-5 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
              <span className="h-[2px] w-10 bg-orange-500" />
              ÇÖZÜM ALANLARIMIZ
            </p>

            <h2 className="text-4xl font-black leading-tight text-green-950 md:text-5xl">
              İhtiyacınıza uygun
              <span className="block text-green-700">
                enerji çözümleri.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              Her projenin ihtiyacı farklıdır. Hizmet alanlarımızı
              inceleyerek projenize uygun seçenekleri değerlendirebilirsiniz.
            </p>
          </div>

          {/* HİZMETLER */}
          <div className="space-y-12">
            {services.map((service, index) => (
              <article
                key={service.number}
                className="group grid overflow-hidden rounded-[2rem] border border-green-950/5 bg-white shadow-sm transition duration-500 hover:shadow-2xl md:min-h-[430px] md:grid-cols-2"
              >
                {/* GÖRSEL */}
                <div
                  className={`relative min-h-[290px] overflow-hidden md:min-h-[430px] ${
                    index % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/60 via-transparent to-transparent" />

                  <span className="absolute left-7 top-7 rounded-full bg-orange-500 px-5 py-3 text-sm font-black text-white shadow-lg">
                    {service.number}
                  </span>

                  <span className="absolute bottom-7 left-7 text-xs font-extrabold tracking-[0.2em] text-white">
                    {service.tag}
                  </span>
                </div>

                {/* AÇIKLAMA */}
                <div className="flex flex-col justify-center p-8 md:p-14 lg:p-16">
                  <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
                    HİZMET {service.number}
                  </p>

                  <h3 className="text-3xl font-black leading-tight text-green-950 md:text-4xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-lg font-bold text-green-700">
                    {service.subtitle}
                  </p>

                  <p className="mt-6 leading-8 text-gray-600">
                    {service.description}
                  </p>

                  <div className="mt-9 border-t border-green-900/10 pt-7">
                    <Link
                      href="/iletisim"
                      className="inline-flex items-center gap-3 rounded-full bg-green-900 px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-orange-500"
                    >
                      Bilgi Alın
                      <span className="text-xl">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* İLETİŞİM ÇAĞRISI */}
      <section className="relative overflow-hidden bg-green-950 px-6 py-24">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1600"
            alt=""
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-green-950/75" />

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-400">
            PROJENİZİ KONUŞALIM
          </p>

          <h2 className="text-4xl font-black leading-tight text-white md:text-5xl">
            İhtiyacınıza uygun çözümü birlikte değerlendirelim.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/75">
            Hizmetlerimiz hakkında bilgi almak ve projenizi görüşmek için
            bizimle iletişime geçebilirsiniz.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/iletisim"
              className="rounded-full bg-orange-500 px-9 py-4 font-extrabold text-white transition hover:bg-orange-600"
            >
              İletişime Geçin →
            </Link>

            <a
              href="https://wa.me/905445857270"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-9 py-4 font-bold text-white transition hover:bg-white hover:text-green-950"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
