
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "İhtiyaç Analizi",
    description:
      "Yatırım fikrinizi, proje kapsamınızı ve enerji ihtiyaçlarınızı değerlendiriyoruz.",
  },
  {
    number: "02",
    title: "Destek Araştırması",
    description:
      "Projenize uygun olabilecek güncel hibe ve teşvik programlarını inceliyoruz.",
  },
  {
    number: "03",
    title: "Proje Hazırlığı",
    description:
      "İlgili programın koşullarına göre proje hazırlık sürecini planlıyoruz.",
  },
  {
    number: "04",
    title: "Başvuru Danışmanlığı",
    description:
      "Gerekli belgeler ve başvuru işlemleri konusunda size rehberlik ediyoruz.",
  },
];

const advantages = [
  {
    title: "Projenize Özel Değerlendirme",
    description:
      "Her yatırım fikrini kendi ihtiyaçları ve kapsamı doğrultusunda ele alıyoruz.",
    icon: "01",
  },
  {
    title: "Güncel Destek Araştırması",
    description:
      "Başvuru koşullarını ve ilgili destek programlarının güncel durumunu inceliyoruz.",
    icon: "02",
  },
  {
    title: "Süreç Boyunca Danışmanlık",
    description:
      "Proje hazırlığından başvuru aşamasına kadar ihtiyaç duyduğunuz konularda destek sunuyoruz.",
    icon: "03",
  },
];

export default function HibeDanismanligi() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#102f20]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=2000')",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102f20] via-[#102f20]/95 to-[#102f20]/65" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <span className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-bold tracking-[0.18em] text-white">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              YOLDAŞ ELEKTRİK
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
              Hibe ve Proje
              <span className="block text-orange-400">
                Danışmanlığı
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/80">
              Güneş enerjisi yatırımlarınız için uygun olabilecek destek
              programlarını araştırıyor, proje hazırlık ve başvuru
              süreçlerinde yanınızda oluyoruz.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/iletisim"
                className="rounded-full bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
              >
                Projenizi Görüşelim →
              </Link>

              <Link
                href="#surec"
                className="rounded-full border border-white/40 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-green-950"
              >
                Süreci İnceleyin
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] border border-white/20" />
            <img
              src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200"
              alt="Enerji altyapısı"
              className="relative h-[320px] w-full rounded-[1.8rem] object-cover shadow-2xl md:h-[430px]"
            />
            <div className="absolute -bottom-7 left-5 right-5 rounded-2xl border border-white/50 bg-[#f8f8ef] p-6 shadow-xl sm:left-auto sm:right-[-20px] sm:w-72">
              <p className="text-xs font-extrabold tracking-widest text-orange-500">
                YOLDAŞ ELEKTRİK
              </p>
              <p className="mt-2 text-lg font-extrabold text-green-950">
                Yatırım fikrinizi birlikte değerlendirelim.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="font-bold uppercase tracking-[0.2em] text-orange-500">
            Danışmanlık Yaklaşımımız
          </p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight text-green-950 md:text-5xl">
            Her proje için doğru destek yolunu araştırıyoruz.
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Yatırımınızın kapsamını anlamakla başlayan süreci, uygun olabilecek
            destek programlarının araştırılması ve proje hazırlığıyla
            sürdürüyoruz.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {advantages.map((item) => (
            <article
              key={item.icon}
              className="rounded-[1.8rem] border border-green-900/10 bg-white/80 p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-900 text-lg font-extrabold text-orange-400">
                {item.icon}
              </span>
              <h3 className="mt-7 text-xl font-extrabold text-green-950">
                {item.title}
              </h3>
              <p className="mt-4 leading-7 text-gray-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="surec" className="bg-[#e5eddf] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-[0.2em] text-orange-500">
              Çalışma Sürecimiz
            </p>
            <h2 className="mt-4 text-4xl font-extrabold text-green-950 md:text-5xl">
              Projenizin yol haritası
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              İhtiyaçlarınızı belirliyor, süreci planlı ve anlaşılır
              adımlarla ilerletiyoruz.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {steps.map((step) => (
              <article
                key={step.number}
                className="flex gap-6 rounded-[1.8rem] border border-white bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl md:p-9"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-green-900 text-xl font-extrabold text-orange-400">
                  {step.number}
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-green-950 md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-600">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-[#dce8d8] p-8 md:grid-cols-2 md:items-center md:p-14">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-600">
              Önemli Bilgilendirme
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-green-950 md:text-4xl">
              Her yatırımın destek koşulları farklıdır.
            </h2>
            <p className="mt-6 leading-8 text-gray-700">
              Hibe ve teşvik programlarının başvuru koşulları, bütçeleri ve
              değerlendirme kriterleri değişebilir. Destek uygunluğu,
              ilgili programın güncel şartlarına göre belirlenir.
            </p>
          </div>

          <div className="rounded-[1.7rem] bg-white p-8 shadow-lg md:p-10">
            <h3 className="text-2xl font-extrabold text-green-950">
              Projenizi konuşalım.
            </h3>
            <p className="mt-4 leading-7 text-gray-600">
              Yatırım fikrinizi paylaşın. İhtiyaçlarınızı birlikte
              değerlendirelim ve danışmanlık süreci hakkında bilgi verelim.
            </p>
            <Link
              href="/iletisim"
              className="mt-8 inline-flex rounded-full bg-green-900 px-8 py-4 font-bold text-white transition hover:bg-orange-500"
            >
              İletişime Geçin →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
