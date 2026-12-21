import Image from "next/image";
import Link from "next/link";
import WorkIndex from "@/components/WorkIndex";
import { projects, site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Web Developer in Kannur",
  description:
    "Need a web developer in Kannur? I build thoughtful, responsive websites for businesses in Kannur and across Kerala, from the first brief to launch.",
  path: "/web-developer-kannur",
});

const services = [
  {
    title: "A new business website",
    description:
      "A clear, professional site that explains what you offer, answers the questions customers have, and makes it easy to get in touch.",
    items: ["Web design", "Webflow", "WordPress"],
  },
  {
    title: "A redesign that makes sense",
    description:
      "If your current site feels dated or is difficult to use, I can rethink its structure and give it a more useful, consistent experience.",
    items: ["Page structure", "Responsive design", "Content layouts"],
  },
  {
    title: "A better-running website",
    description:
      "I can improve an existing site’s usability, loading experience, and day-to-day maintainability, then help you plan what to tackle next.",
    items: ["Performance", "Accessibility", "Ongoing support"],
  },
];

const faqs = [
  {
    question: "Can I work with you if my business is in Kannur?",
    answer:
      "Yes. I work with businesses in Kannur and elsewhere in Kerala. Share what you need, and we can discuss the project and the best way to work together.",
  },
  {
    question: "What kind of websites do you build?",
    answer:
      "I build business websites, portfolios, and service websites using Webflow, WordPress, or custom code. The right option depends on your content, budget, and how you want to manage the site.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send me a short note about your business, what the website needs to do, and any timing you have in mind. I’ll reply so we can talk through the scope before anything starts.",
  },
];

const clientLogoExtensions = {
  "colourland-uae": "png",
  "kjp-designs": "png",
  mercian: "png",
  "living-water-dentistry": "png",
  "pacific-supply-fzco": "png",
  haidabim: "png",
  "katara-limousine": "jpg",
  bosq: "png",
  "iretex-premier": "webp",
  "global-medilink": "png",
  "aman-abs": "svg",
  "mcc-global": "webp",
  herbartizan: "svg",
  "neerozhukkil-vaidyasala": "png",
  "charter-247": "png",
  autosmarts: "svg",
  "elite-infotech": "jpg",
  "cliffton-park-club": "webp",
};

const faviconFallbacks = new Set([
  "colourland-uae",
  "kjp-designs",
  "mercian",
  "living-water-dentistry",
  "pacific-supply-fzco",
  "katara-limousine",
  "bosq",
  "charter-247",
]);

const clientLogos = projects.map((project) => ({
  ...project,
  logo: `/client-logos/${project.slug}.${clientLogoExtensions[project.slug]}`,
  favicon: faviconFallbacks.has(project.slug),
}));

export default function WebDeveloperKannurPage() {
  return (
    <div className="kannur-page">
      <div className="container">
      <header className="page-head">
        <h1>Web developer in Kannur</h1>
        <p className="page-head__lead">
          I&apos;m Shervin Wilson, a web developer in Kerala. I work with
          businesses in Kannur to design and build websites that feel considered,
          work smoothly on mobile, and make the next step clear for customers.
        </p>
        <div className="actions">
          <Link href="/contact" className="btn btn--solid">
            Let&apos;s talk
          </Link>
        </div>
      </header>

      <section
        className="section section--tight"
        aria-labelledby="approach-title"
      >
        <div className="about about--compact">
          <figure className="about__portrait">
            <Image
              src={site.aboutPortrait || site.portrait}
              alt="Shervin Wilson, web developer in Kerala"
              fill
              sizes="(max-width: 800px) 90vw, 28vw"
              priority
            />
          </figure>
          <div className="about__body">
            <h2 id="approach-title" className="about__lead">
              A good website should make your work easier to understand.
            </h2>
            <p>
              When someone lands on your site, they should quickly understand
              what you do, who you help, and how to reach you. That sounds
              simple, but it takes more than a good-looking homepage. The
              content, page structure, and details on every screen all need to
              work together.
            </p>
            <p>
              I bring design and development together, from shaping the pages
              around your business to building and checking the finished site.
              You get a direct point of contact and a website planned for real
              visitors, not just a launch-day screenshot.
            </p>
            <p>
              Whether you serve customers in Kannur, nearby towns, or across
              Kerala, your site can give people a clear picture of your business
              before they get in touch.
            </p>
          </div>
        </div>
      </section>

      <section
        className="client-logos section section--tight"
        aria-labelledby="client-logos-title"
      >
        <div className="section__head">
          <div>
            <p className="services__eyebrow">Selected clients /</p>
            <h2 id="client-logos-title">Businesses I&apos;ve worked with.</h2>
          </div>
        </div>
        <div
          className="client-logos__viewport"
          role="region"
          aria-label="Client logos"
          tabIndex={0}
        >
          <div className="client-logos__track">
            {[false, true].map((isDuplicate) => (
              <ul
                className="client-logos__group"
                key={String(isDuplicate)}
                aria-hidden={isDuplicate || undefined}
              >
                {clientLogos.map((client) => (
                  <li
                    className={
                      client.favicon
                        ? "client-logos__item client-logos__item--favicon"
                        : "client-logos__item"
                    }
                    key={client.slug}
                  >
                    {client.favicon ? (
                      <div className="client-logos__fallback">
                        <span className="client-logos__icon">
                          <Image
                            src={client.logo}
                            alt=""
                            fill
                            sizes="40px"
                            loading="eager"
                          />
                        </span>
                        <span className="client-logos__name">
                          {client.title}
                        </span>
                      </div>
                    ) : (
                      <span className="client-logos__image">
                        <Image
                          src={client.logo}
                          alt={isDuplicate ? "" : `${client.title} logo`}
                          fill
                          sizes="(max-width: 700px) 128px, 192px"
                          loading="eager"
                        />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="section__head">
          <div>
            <p className="services__eyebrow">Ways I can help /</p>
            <h2 id="services-title">Websites built around your business.</h2>
          </div>
        </div>
        <div className="services__list">
          {services.map((service, index) => (
            <article className="service-row" key={service.title}>
              <span className="service-row__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{service.title}</h3>
              <div className="service-row__copy">
                <p>{service.description}</p>
                <ul className="service-row__items">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      </div>

      <section
        className="section kannur-selected-work"
        aria-labelledby="selected-work-title"
      >
        <div className="container">
          <div className="section__head">
            <div>
              <p className="services__eyebrow">Recent projects /</p>
              <h2 id="selected-work-title">Selected work.</h2>
            </div>
          </div>
          <WorkIndex projects={projects.slice(0, 4)} />
        </div>
      </section>

      <section
        className="section section--cta section--cta-mid"
        aria-labelledby="mid-contact-title"
      >
        <div className="container">
          <div className="contact">
            <p className="contact__eyebrow">Have a project in Kannur? /</p>
            <h2 id="mid-contact-title">Let&apos;s talk about your website.</h2>
            <div className="actions">
              <Link href="/contact" className="btn btn--solid">
                Let&apos;s talk
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
      <section className="section" aria-labelledby="process-title">
        <div className="process__head">
          <div>
            <p className="process__eyebrow">A clear process /</p>
            <h2 id="process-title">From first conversation to launch.</h2>
          </div>
          <p className="process__intro">
            You don&apos;t need a finished brief to get started. We can work out
            what the site needs to do and make sensible decisions as the project
            takes shape.
          </p>
        </div>
        <ol className="process__steps">
          <li>
            <span className="process__number">01</span>
            <h3>Talk it through</h3>
            <p>
              We discuss your business, audience, goals, content, and any
              challenges with your current site.
            </p>
          </li>
          <li>
            <span className="process__number">02</span>
            <h3>Design and build</h3>
            <p>
              I shape the page structure and visual direction, then build a
              responsive site around the agreed scope.
            </p>
          </li>
          <li>
            <span className="process__number">03</span>
            <h3>Review and launch</h3>
            <p>
              We check the site together, make the final refinements, and get it
              ready to go live.
            </p>
          </li>
        </ol>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="section__head">
          <h2 id="faq-title">A few common questions.</h2>
        </div>
        <div className="services__list">
          {faqs.map((faq, index) => (
            <article className="service-row" key={faq.question}>
              <span className="service-row__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{faq.question}</h3>
              <div className="service-row__copy">
                <p>{faq.answer}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      </div>

      <section className="section section--cta" aria-labelledby="contact-title">
        <div className="container">
          <div className="contact">
            <p className="contact__eyebrow">Have a project in Kannur? /</p>
            <h2 id="contact-title">
              Let&apos;s make a website that works for your business.
            </h2>
            <div className="actions">
              <Link href="/contact" className="btn btn--solid">
                Get in touch
              </Link>
              <Link href="/work" className="btn">
                Browse selected work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
