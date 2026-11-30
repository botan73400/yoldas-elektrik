
import Image from "next/image";
import Link from "next/link";

export default function Hakkimizda() {
  return (
    <main className="overflow-hidden">
      {/* SAYFA BAŞLIĞI */}
      <section className="relative flex min-h-[480px] items-center overflow-hidden bg-green-950">
        <Image
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=2000"
          alt="Güneş enerjisi panelleri"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-950/75 to-green-950/30" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28">
          <p className="mb-6 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.22em] text-orange-400">
            <span className="h-[2px] w-10 bg-orange-500" />
            YOLDAŞ ELEKTRİK
          </p>

          <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl md:text-7xl">
            Hakkımızda
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">
            Enerjinin gücünü doğayla buluşturan çözümler için çalışıyoruz.
          </p>

          <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-white/70">
            <Link href="/" className="transition hover:text-orange-400">
              Ana Sayfa
            </Link>
            <span className="text-orange-400">/</span>
            <span className="text-white">Hakkımızda</span>
          </div>
        </div>
      </section>

      {/* BİZ KİMİZ */}
      <section className="bg-[#f8f8ef] px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
              <span className="h-[2px] w-10 bg-orange-500" />
              BİZ KİMİZ?
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight text-green-950 md:text-5xl">
              Enerji ihtiyaçlarınızda
              <span className="block text-green-700">
                yanınızdayız.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-base leading-8 text-gray-600 md:text-lg">
              <p>
                Yoldaş Elektrik olarak güneş enerjisi sistemleri ve elektrik
                çözümleri alanında hizmet sunuyoruz.
              </p>

              <p>
                Çatı GES, arazi GES, tarımsal sulama ve hibe proje
                danışmanlığı alanlarında ihtiyaçlarınıza uygun çözümler
                geliştirmeyi hedefliyoruz.
              </p>

              <p>
                Silopi ve çevresinde projelendirme, teknik destek ve
                danışmanlık hizmetlerimizle yanınızdayız.
              </p>
            </div>

            <Link
              href="/iletisim"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-green-900 px-8 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-orange-500"
            >
              Bizimle İletişime Geçin
              <span className="text-xl">→</span>
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-tr-[2rem] border-r-4 border-t-4 border-orange-500" />

            <div className="relative h-[420px] overflow-hidden rounded-[2rem] shadow-2xl md:h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200"
                alt="Enerji altyapısı"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-7 -left-5 rounded-2xl bg-orange-500 px-7 py-6 text-white shadow-xl md:-left-8">
              <p className="text-xl font-black">Yoldaş Elektrik</p>
              <p className="mt-2 text-sm text-white/90">
                Enerji çözümlerinde yanınızda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HİZMET YAKLAŞIMIMIZ */}
      <section className="bg-[#e8efe3] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
              ÇALIŞMA ALANLARIMIZ
            </p>

            <h2 className="text-4xl font-black text-green-950 md:text-5xl">
              Enerji için farklı çözümler
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Farklı ihtiyaçlara yönelik güneş enerjisi ve proje
              danışmanlığı hizmetleri sunuyoruz.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "☀",
                title: "Çatı GES",
                text: "Çatı alanlarına yönelik güneş enerjisi çözümleri.",
              },
              {
                icon: "🌞",
                title: "Arazi GES",
                text: "Arazi tipi güneş enerjisi projelerinin değerlendirilmesi.",
              },
              {
                icon: "🌱",
                title: "Tarımsal Sulama",
                text: "Tarımsal sulama ihtiyaçlarına yönelik enerji çözümleri.",
              },
              {
                icon: "📋",
                title: "Proje Danışmanlığı",
                text: "Hibe ve proje süreçlerine yönelik danışmanlık.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group rounded-3xl border border-green-950/5 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-3xl transition group-hover:bg-orange-500">
                  {item.icon}
                </div>

                <h3 className="mt-7 text-xl font-black text-green-950">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KAPANIŞ */}
      <section className="relative overflow-hidden bg-green-950 px-6 py-24 text-center">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1600"
            alt=""
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-green-950/70" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-orange-400">
            YOLDAŞ ELEKTRİK
          </p>

          <h2 className="text-4xl font-black leading-tight text-white md:text-5xl">
            Daha verimli bir enerji geleceği için birlikte çalışalım.
          </h2>

          <p className="mt-6 leading-8 text-white/75">
            Projenizi konuşmak ve hizmetlerimiz hakkında bilgi almak için
            bizimle iletişime geçebilirsiniz.
          </p>

          <Link
            href="/iletisim"
            className="mt-9 inline-flex rounded-full bg-orange-500 px-9 py-4 font-extrabold text-white transition hover:bg-orange-600"
          >
            İletişime Geçin →
          </Link>
        </div>
      </section>
    </main>
  );
}
