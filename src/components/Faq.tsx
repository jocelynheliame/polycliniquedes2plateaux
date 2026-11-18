import { faq, photos } from "@/content/site";
import Photo from "./Photo";

export default function Faq() {
  return (
    <section id="faq" className="container-page section-y">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="h2" data-split>
            L&apos;essentiel, en quelques lignes.
          </h2>
          <div data-reveal-img className="relative mt-8 hidden aspect-[4/5] max-w-[420px] overflow-hidden rounded-[28px] lg:block">
            <div data-parallax className="absolute inset-[-6%_0]">
              <Photo photo={photos.sourire} sizes="420px" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-7" data-stagger>
          {faq.map((item) => (
            <details key={item.q} className="group mb-3 rounded-[24px] bg-white transition-shadow duration-300 open:shadow-[var(--shadow-soft)]">
              <summary className="flex min-h-[76px] cursor-pointer list-none items-center justify-between gap-5 px-6 py-4 text-[18px] font-medium leading-snug tracking-tight lg:px-8 lg:text-[22px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-page text-brand-deep transition-colors duration-300 group-open:bg-brand-deep group-open:text-white"
                >
                  <span className="absolute h-[2px] w-4 bg-current" />
                  <span className="absolute h-4 w-[2px] bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="faq-answer max-w-xl px-6 pb-7 text-muted lg:px-8">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
