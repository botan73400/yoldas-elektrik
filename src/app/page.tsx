
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Çatı GES",
    description:
      "Çatı alanlarına uygun güneş enerjisi sistemleri için proje ve çözüm değerlendirmesi.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1000",
    tag: "Konut ve işletmeler",
  },
  {
    number: "02",
    title: "Arazi GES",
    description:
      "Arazi tipi güneş enerjisi projeleri için planlama ve teknik değerlendirme.",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1000",
    tag: "Arazi projeleri",
  },
  {
    number: "03",
    title: "Tarımsal Sulama",
    description:
      "Tarımsal sulama ihtiyaçlarına yönelik güneş enerjisi çözümleri.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000",
    tag: "Tarım ve sulama",
  },
];

const steps = [
  {
    number: "01",
    title: "Tanışalım",
    description:
      "Projenizi, beklentilerinizi ve enerji ihtiyacınızı birlikte değerlendirelim.",
  },
  {
    number: "02",
    title: "Değerlendirelim",
    description:
      "İhtiyacınıza uygun teknik seçenekleri ve proje detaylarını inceleyelim.",
  },
  {
    number: "03",
    title: "Planlayalım",
    description:
      "Projenizin sonraki aşamaları için birlikte bir yol haritası oluşturalım.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#f8f8ef]">
      {/* HERO */}
      <section className="relative isolate min-h-[680px] overflow-hidden bg-[#153b2a] lg:min-h-[760px]">
        <Image
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=2200"
          alt="Güneş enerjisi panelleri"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102c20]/95 via-[#102c20]/80 to-[#102c20]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102c20]/65 via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-5 py-24 sm:px-8 lg:min-h-[760px] lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-bold tracking-[0.16em] text-white backdrop-blur-md sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              YOLDAŞ ELEKTRİK · SİLOPİ
            </div>

            <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Güneşten Gelen
              <span className="block text-orange-400">Güç,</span>
              Geleceğe Açılan
              <span className="block">Yol.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Güneş enerjisi sistemleri, tarımsal sulama ve proje danışmanlığı
              alanlarında ihtiyaçlarınıza uygun çözümleri birlikte
              değerlendirelim.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/iletisim"
                className="inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-4 font-extrabold text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-600"
              >
                Projenizi Konuşalım <span className="ml-3 text-xl">↗</span>
              </Link>

              <Link
                href="/hizmetlerimiz"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur transition hover:bg-white hover:text-green-950"
              >
                Hizmetlerimizi Keşfedin
              </Link>
            </div>
          </div>

          <div className="absolute bottom-10 right-10 hidden max-w-[270px] border-l-2 border-orange-400 pl-6 text-white lg:block">
            <p className="text-xs font-bold tracking-[0.2em] text-orange-300">
              TEMİZ ENERJİ
            </p>
            <p className="mt-3 text-xl font-bold leading-8">
              Güneşin gücünü projelerinizle buluşturun.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-orange-500 via-orange-300 to-transparent" />
      </section>

      {/* HİZMET ÖZETİ */}
      <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-5 rounded-b-3xl border border-green-900/5 bg-white px-6 py-8 shadow-xl md:grid-cols-3 md:px-10">
          <div className="flex items-center gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
              ☀
            </div>
            <div>
              <h3 className="font-extrabold text-green-950">Güneş Enerjisi</h3>
              <p className="mt-1 text-sm text-gray-500">Çatı ve arazi çözümleri</p>
            </div>
          </div>

          <div className="flex items-center gap-5 border-green-900/10 md:border-l md:pl-8">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-2xl">
              🌱
            </div>
            <div>
              <h3 className="font-extrabold text-green-950">Tarımsal Sulama</h3>
              <p className="mt-1 text-sm text-gray-500">Güneş enerjili çözümler</p>
            </div>
          </div>

          <div className="flex items-center gap-5 border-green-900/10 md:border-l md:pl-8">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
              📋
            </div>
            <div>
              <h3 className="font-extrabold text-green-950">Proje Danışmanlığı</h3>
              <p className="mt-1 text-sm text-gray-500">Hibe ve proje süreçleri</p>
            </div>
          </div>
        </div>
      </section>

      {/* HAKKIMIZDA */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-28 w-28 rounded-tl-[2rem] border-l-4 border-t-4 border-orange-500 sm:-left-6 sm:-top-6 sm:h-36 sm:w-36" />

            <Image
              src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200"
              alt="Enerji altyapısı"
              width={900}
              height={750}
              unoptimized
              className="relative h-[340px] w-full rounded-[2rem] object-cover shadow-xl sm:h-[480px]"
            />

            <div className="absolute -bottom-8 right-4 max-w-[250px] rounded-2xl bg-green-900 p-6 text-white shadow-xl sm:-right-7 sm:p-8">
              <p className="text-sm font-bold text-orange-300">
                YOLDAŞ ELEKTRİK
              </p>
              <p className="mt-2 text-xl font-extrabold leading-snug">
                Enerji çözümlerinde yanınızda.
              </p>
            </div>
          </div>

          <div className="pt-8 lg:pt-0">
            <p className="mb-5 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
              <span className="h-[2px] w-10 bg-orange-500" />
              Hakkımızda
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-green-950 sm:text-5xl">
              Enerjide doğru
              <span className="block text-green-700">çözümler, güçlü yarınlar.</span>
            </h2>

            <p className="mt-7 text-lg leading-8 text-gray-600">
              Enerji ihtiyaçlarınıza uygun çözümleri değerlendirmek,
              projelerinizi planlamak ve süreç boyunca yanınızda olmak için
              çalışıyoruz.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Çatı GES, arazi GES, tarımsal sulama ve hibe proje danışmanlığı
              alanlarında ihtiyaçlarınıza yönelik hizmet sunuyoruz.
            </p>

            <Link
              href="/hakkimizda"
              className="mt-9 inline-flex items-center gap-4 rounded-full border border-green-900/20 px-7 py-4 font-extrabold text-green-900 transition hover:border-green-900 hover:bg-green-900 hover:text-white"
            >
              Firmamızı Tanıyın <span className="text-xl">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* HİZMETLER */}
      <section className="bg-[#e9efe2] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
                <span className="h-[2px] w-10 bg-orange-500" />
                Neler Yapıyoruz?
              </p>
              <h2 className="text-4xl font-black tracking-tight text-green-950 sm:text-5xl">
                Hizmet Alanlarımız
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-gray-600">
                İhtiyaçlarınıza ve projenizin kapsamına uygun çözümleri birlikte
                değerlendirelim.
              </p>
            </div>

            <Link
              href="/hizmetlerimiz"
              className="inline-flex items-center gap-3 font-extrabold text-green-900 transition hover:gap-5 hover:text-orange-600"
            >
              Tüm Hizmetlerimiz <span className="text-xl">→</span>
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                href="/hizmetlerimiz"
                key={service.number}
                className="group overflow-hidden rounded-[2rem] border border-green-950/5 bg-white shadow-md transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                <div className="relative h-[280px] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/10 to-transparent" />

                  <span className="absolute left-6 top-6 rounded-full border border-white/30 bg-white/15 px-5 py-2 text-sm font-black text-white backdrop-blur-md">
                    {service.number}
                  </span>

                  <div className="absolute bottom-7 left-7 right-7">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
                      {service.tag}
                    </p>
                    <h3 className="text-3xl font-black text-white">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="p-7">
                  <p className="min-h-[84px] leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-green-900/10 pt-5">
                    <span className="font-extrabold text-green-900">
                      Detayları İncele
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-xl text-green-900 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ÇALIŞMA SÜRECİ */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
            Birlikte İlerleyelim
          </p>
          <h2 className="text-4xl font-black tracking-tight text-green-950 sm:text-5xl">
            Projeniz nasıl ilerleyecek?
          </h2>
          <p className="mt-6 leading-8 text-gray-600">
            İlk görüşmeden proje planlamasına kadar ihtiyaçlarınıza göre adım
            adım ilerleyelim.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-[1.8rem] border border-green-900/10 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="text-5xl font-black text-orange-500">
                  {step.number}
                </span>
                <span className="text-3xl text-green-200">↗</span>
              </div>
              <h3 className="mt-9 text-2xl font-black text-green-950">
                {step.title}
              </h3>
              <p className="mt-5 leading-8 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HİBE DANIŞMANLIĞI */}
      <section className="bg-[#f1eee2] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-[2rem] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2 lg:p-14">
          <div>
            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
              Proje ve Hibe Danışmanlığı
            </p>

            <h2 className="text-3xl font-black leading-tight text-green-950 sm:text-4xl">
              Projeniz için doğru yol haritasını birlikte değerlendirelim.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Hibe ve destek programları hakkında bilgi almak, proje
              ihtiyaçlarınızı değerlendirmek ve süreçleri planlamak için
              bizimle iletişime geçebilirsiniz.
            </p>

            <Link
              href="/hibe-danismanligi"
              className="mt-8 inline-flex rounded-full bg-green-900 px-7 py-4 font-bold text-white transition hover:bg-green-800"
            >
              Hibe Danışmanlığını İncele →
            </Link>
          </div>

          <div className="relative h-[280px] overflow-hidden rounded-[1.5rem] sm:h-[390px]">
            <Image
              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200"
              alt="Güneş enerjisi projesi"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section className="relative isolate overflow-hidden bg-[#102c20] px-5 py-28 sm:px-8 lg:px-10 lg:py-36">
        <Image
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1800"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#102c20]/95 via-[#153b2a]/90 to-[#102c20]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-green-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-orange-300/30 bg-white/10 px-5 py-3 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-orange-400" />
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300 sm:text-sm">
              Yoldaş Elektrik · Silopi
            </span>
          </div>

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-white/60">
            Bir sonraki adımı birlikte atalım
          </p>

          <h2 className="mx-auto max-w-3xl text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Enerjinizi geleceğe
            <span className="block text-orange-400">birlikte taşıyalım.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
            Çatı GES, arazi GES, tarımsal sulama veya proje danışmanlığı
            ihtiyaçlarınızı bizimle paylaşın. Projenizi birlikte değerlendirelim.
          </p>

          <div className="mt-11 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/iletisim"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-9 py-4 font-extrabold text-white shadow-xl shadow-orange-950/20 transition duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-2xl"
            >
              İletişime Geçin
              <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>

            <a
              href="https://wa.me/905445857270"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-9 py-4 font-bold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-green-950"
            >
              <span>WhatsApp Üzerinden Yazın</span>
              <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <div className="mx-auto mt-16 grid max-w-2xl gap-5 border-t border-white/15 pt-8 sm:grid-cols-2">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">
                WhatsApp
              </span>
              <a
                href="https://wa.me/905445857270"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-extrabold text-white transition hover:text-orange-300"
              >
                WhatsApp Üzerinden Yazın
              </a>
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">
                Hizmet Bölgemiz
              </span>
              <span className="text-lg font-extrabold text-white">
                Silopi / Şırnak
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
