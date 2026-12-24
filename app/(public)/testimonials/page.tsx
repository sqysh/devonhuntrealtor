import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Star } from "lucide-react";
import Picture from "@/components/_shared/Picture";
import ContactMeBtn from "@/components/_shared/ContactMeBtn";
import { TESTIMONIALS } from "./_constants/testimonials.constants";
import { ALSO_CLOSED_IN, SALES } from "./_constants/sales.constants";
import { REVIEW_PROFILES } from "@/lib/schema/devon";

export const metadata: Metadata = pageMetadata({
  path: "/testimonials",
  title: "Client Testimonials",
  description:
    "Reviews from buyers, sellers, and renters who worked with Devon Hunt, a Massachusetts Realtor\u00AE with The Proper Nest Real Estate in Marblehead, MA.",
});

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    // Skip "&" in couples' names, so "John & Laurie" is JL, not J&.
    .filter((part) => /^\p{L}/u.test(part))
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

export default function Testimonials() {
  return (
    <div className="bg-background">
      <header className="shell pb-12 pt-20 md:pb-16 md:pt-28 lg:pt-36 short:pb-8 short:pt-10">
        <p className="flex items-center gap-5 text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
          In their words
          <span aria-hidden="true" className="h-px w-14 bg-rule" />
        </p>

        <h1 className="mt-7 text-[clamp(2.75rem,9vw,6rem)] font-medium uppercase leading-[0.88] tracking-tight text-foreground">
          Testimonials
        </h1>

        <p className="mt-8 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
          Helping you get more for your real estate.
        </p>
      </header>

      <section
        aria-label="Client testimonials"
        className="shell border-t border-border pb-20 pt-12 md:pb-28 md:pt-16"
      >
        <ul className="grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-2 lg:gap-x-16">
          {TESTIMONIALS.map((testimonial) => {
            const rating = 5;

            return (
              <li key={testimonial.name}>
                <figure className="flex h-full flex-col border-t-2 border-rule pt-7">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        aria-hidden="true"
                        className={`h-4 w-4 ${
                          index < rating
                            ? "fill-current text-amber-500"
                            : "text-border"
                        }`}
                      />
                    ))}
                    <span className="sr-only">Rated {rating} out of 5</span>
                  </div>

                  <blockquote className="mt-6 flex-1">
                    <p className="text-xl font-medium leading-snug tracking-tight text-foreground lg:text-2xl">
                      {testimonial.title}
                    </p>
                    <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted-foreground">
                      {testimonial.desc}
                    </p>
                  </blockquote>

                  <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                    {testimonial.img ? (
                      <Picture
                        src={testimonial.img}
                        alt=""
                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                        sizes="48px"
                        priority={false}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary-subtle text-sm font-bold tracking-wide text-on-primary-subtle"
                      >
                        {initials(testimonial.name)}
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="truncate text-sm text-subtle-foreground">
                        {testimonial.type} &middot; {testimonial.town}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        aria-labelledby="testimonials-sales"
        className="shell mb-16 md:mb-20"
      >
        <div className="border-t border-border pt-10">
          <h2
            id="testimonials-sales"
            className="text-xl font-medium uppercase leading-tight tracking-tight text-foreground md:text-2xl"
          >
            Recent sales
          </h2>
          <ul className="mt-6 border-b border-border">
            {SALES.map((sale) => (
              <li
                key={`${sale.town}-${sale.home}-${sale.year}`}
                className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-border py-4 sm:grid-cols-[10rem_1fr_auto]"
              >
                <span className="font-medium text-foreground">{sale.town}</span>
                <span className="col-span-2 row-start-2 text-sm text-muted-foreground sm:col-span-1 sm:row-start-auto sm:text-base">
                  {sale.home} &middot; {sale.side}
                </span>
                <span className="text-sm tabular-nums text-subtle-foreground sm:text-base">
                  {sale.year}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
            I&rsquo;ve also closed in {ALSO_CLOSED_IN.slice(0, -1).join(", ")},
            and {ALSO_CLOSED_IN.at(-1)}.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="testimonials-review"
        className="shell mb-16 md:mb-20"
      >
        <div className="border-t border-border pt-10">
          <h2
            id="testimonials-review"
            className="text-xl font-medium uppercase leading-tight tracking-tight text-foreground md:text-2xl"
          >
            Worked with me?
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted-foreground">
            A few words about your experience helps the next buyer or seller
            find the right agent. Read more reviews, or leave your own, on:
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {REVIEW_PROFILES.map(({ label, url }) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold uppercase tracking-[0.16em] text-foreground underline decoration-rule underline-offset-4 transition-colors duration-200 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="testimonials-cta"
        className="shell mb-20 md:mb-28"
      >
        <div className="border-l-2 border-rule py-2 pl-6 md:pl-8">
          <h2
            id="testimonials-cta"
            className="text-2xl font-medium uppercase leading-tight tracking-tight text-foreground md:text-3xl"
          >
            Ready to start yours?
          </h2>
          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-muted-foreground">
            Every one of these began with a conversation. Tell me what
            you&rsquo;re looking for and we&rsquo;ll go from there.
          </p>
          <div className="mt-8">
            <ContactMeBtn />
          </div>
        </div>
      </section>
    </div>
  );
}
