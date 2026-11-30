
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    number: "01",
    category: "ÇATI GES",
    title: "Çatı Güneş Enerjisi Sistemleri",
    description:
      "Konut ve işletmelerin çatı alanlarına yönelik güneş enerjisi çözümleri.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600",
    size: "large",
  },
  {
    number: "02",
    category: "ARAZİ GES",
    title: "Arazi Güneş Enerjisi Sistemleri",
    description:
      "Geniş arazilerde güneş enerjisinden yararlanmaya yönelik sistem çözümleri.",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1400",
    size: "small",
  },
  {
    number: "03",
    category: "TARIMSAL SULAMA",
    title: "Güneş Enerjili Sulama Çözümleri",
    description:
      "Tarımsal sulama ihtiyaçlarına yönelik enerji çözümleri.",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1400",
    size: "small",
  },
];

export default function Projelerimiz() {
  return (
    <main className="overflow-hidden bg-[#f8f8ef]">
      {/* HERO */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-green-950">
        <Image
          src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=2000"
          alt="Güneş enerjisi santrali"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-950/75 to-green-950/30" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-32">
          <p className="mb-7 flex items-center gap-3 text-sm font-extrabold tracking-[0.25em] text-orange-400">
            <span className="h-[2px] w-10 bg-orange-500" />
            YOLDAŞ ELEKTRİK
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-tight text-white md:text-7xl">
            Enerjiye Değer
            <span className="block text-orange-400">
              Katan Çözümler.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-white/80">
            Güneş enerjisi ve tarımsal çözümler alanındaki çalışma
            alanlarımızı keşfedin.
          </p>

          <Link
            href="/iletisim"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-orange-500 px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-orange-600"
          >
            Projenizi Görüşelim
            <span className="text-xl">→</span>
          </Link>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-right text-white/60 md:block">
          <p className="text-xs font-bold tracking-[0.25em]">
            TEMİZ ENERJİ
          </p>
          <p className="mt-2 text-2xl font-black text-white">
            Geleceğe yatırım.
          </p>
        </div>
      </section>

      {/* GALERİ */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-sm font-extrabold tracking-[0.2em] text-orange-600">
              <span className="h-[2px] w-10 bg-orange-500" />
              ÇALIŞMA ALANLARIMIZ
            </p>

            <h2 className="max-w-2xl text-4xl font-black leading-tight text-green-950 md:text-5xl">
              Enerjinin farklı
              <span className="block text-green-700">
                kullanım alanları.
              </span>
            </h2>
          </div>

          <p className="max-w-md leading-8 text-gray-600">
            Farklı ihtiyaçlara yönelik güneş enerjisi ve tarımsal
            çözümlerimizi inceleyin.
          </p>
        </div>

        {/* BÜYÜK GALERİ KARTI */}
        <div className="group relative mb-8 min-h-[430px] overflow-hidden rounded-[2rem] bg-green-950 md:min-h-[570px]">
          <Image
            src={projects[0].image}
            alt={projects[0].title}
            fill
            unoptimized
            sizes="100vw"
            className="object-cover transition duration-1000 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-green-950/95 via-green-950/10 to-transparent" />

          <div className="absolute left-7 top-7 rounded-full bg-orange-500 px-5 py-3 text-xs font-extrabold tracking-wider text-white md:left-10 md:top-10">
            {projects[0].category}
          </div>

          <div className="absolute bottom-8 left-7 right-7 md:bottom-12 md:left-12 md:right-12">
            <p className="mb-4 text-sm font-bold tracking-[0.2em] text-orange-400">
              {projects[0].number} / ÇALIŞMA ALANI
            </p>

            <h3 className="max-w-2xl text-3xl font-black text-white md:text-5xl">
              {projects[0].title}
            </h3>

            <p className="mt-5 max-w-xl leading-7 text-white/80">
              {projects[0].description}
            </p>
          </div>
        </div>

        {/* İKİLİ GALERİ */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.slice(1).map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-[2rem] bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-[300px] overflow-hidden md:h-[360px]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-green-950/60 to-transparent" />

                <span className="absolute left-6 top-6 rounded-full bg-orange-500 px-5 py-3 text-xs font-extrabold text-white">
                  {project.category}
                </span>

                <span className="absolute bottom-5 right-7 text-5xl font-black text-white/70">
                  {project.number}
                </span>
              </div>

              <div className="p-8 md:p-10">
                <h3 className="text-2xl font-black text-green-950">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {project.description}
                </p>

                <div className="mt-7 h-[3px] w-12 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-24" />
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 rounded-2xl border border-green-900/10 bg-white/70 p-5 text-sm leading-7 text-gray-500">
          Bilgilendirme: Bu sayfadaki fotoğraflar temsili görsellerdir.
          Gerçek proje fotoğrafları temin edildiğinde galeri
          güncellenecektir.
        </p>
      </section>

      {/* ALT İLETİŞİM ALANI */}
      <section className="relative overflow-hidden bg-green-950 px-6 py-24">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-6 text-sm font-extrabold tracking-[0.25em] text-orange-400">
            SİZİN PROJENİZ
          </p>

          <h2 className="text-4xl font-black leading-tight text-white md:text-5xl">
            Yeni bir enerji yolculuğuna başlayalım.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl leading-8 text-white/70">
            İhtiyaçlarınızı konuşalım, projeniz için uygun çözümleri
            birlikte değerlendirelim.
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
              className="rounded-full border border-white/30 px-9 py-4 font-bold text-white transition hover:bg-white hover:text-green-950"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
