import { ChevronDown } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema, type Faq } from "@/lib/schema/faq";

/**
 * Native <details> keeps every answer in the HTML, so crawlers and AI
 * assistants read the full text even when the accordion is closed. The
 * FAQPage schema is rendered from the same list.
 */
export default function FaqSection({
  title = "Questions",
  faqs,
  className = "",
}: {
  title?: string;
  faqs: Faq[];
  className?: string;
}) {
  return (
    <section
      aria-labelledby="faq-heading"
      className={`shell border-t border-border pt-12 md:pt-16 ${className}`}
    >
      <JsonLd schema={faqSchema(faqs)} />

      <h2
        id="faq-heading"
        className="text-xs font-semibold uppercase tracking-[0.28em] text-subtle-foreground"
      >
        {title}
      </h2>

      <div className="mt-8 border-b border-border">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group border-t border-border">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-foreground transition-colors duration-200 hover:text-primary-accessible focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-medium leading-snug md:text-lg">
                {question}
              </h3>
              <ChevronDown
                aria-hidden="true"
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="max-w-[68ch] pb-6 text-sm leading-relaxed text-muted-foreground md:text-base">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
