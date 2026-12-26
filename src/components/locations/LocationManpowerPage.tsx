import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, CheckCircle, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import AuroraBackground from "@/components/three/AuroraBackground";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { quoteEnquiry, serviceEnquiry, whatsappEnquiry } from "@/lib/enquiryLinks";

const SITE = "https://shivraj-enterprise.lovable.app";

export interface LocationManpowerContent {
  phase?: 2 | 3 | 4;
  area?: string;
  slug?: string;
  shortLabel?: string;
  description: string;
  introduction: string;
  heading: string;
  paragraphs: string[];
  tasks: { title: string; text: string }[];
  roles: string[];
  roleNote: string;
  siteHeading: string;
  siteNotes: string[];
  steps: { title: string; text: string }[];
  faqs: FaqItem[];
  related: { to: string; title: string; text: string }[];
  locations?: { to: string; title: string; text: string }[];
  closing: string;
}

export default function LocationManpowerPage({ content }: { content: LocationManpowerContent }) {
  const area = content.area ?? `Vapi GIDC Phase ${content.phase}`;
  const label = content.shortLabel ?? `Phase ${content.phase}`;
  const path = `/locations/${content.slug ?? `vapi-gidc-phase-${content.phase}`}`;
  const url = `${SITE}${path}`;
  const enquiry = serviceEnquiry("Factory Manpower", area);
  const schemas = [
    {
      "@context": "https://schema.org", "@type": "Service",
      name: `Manpower Supply in ${area}`, serviceType: "Industrial manpower supply",
      description: content.description, url,
      provider: {
        "@type": "LocalBusiness", name: "Shivraj Enterprise", url: SITE, telephone: "+91-99984-98311",
        address: { "@type": "PostalAddress", streetAddress: "Plot No. 228, A/303, Ved Vihar, Chharwada", addressLocality: "Vapi", addressRegion: "Gujarat", postalCode: "396191", addressCountry: "IN" },
      },
      areaServed: { "@type": "Place", name: area },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE}/locations` },
        { "@type": "ListItem", position: 3, name: area, item: url },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: content.faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
    },
  ];

  return (
    <Layout>
      <Helmet>
        <title>{`Manpower Supply in ${area} | Shivraj Enterprise`}</title>
        <meta name="description" content={content.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={`Manpower Supply in ${area} | Shivraj Enterprise`} />
        <meta property="og:description" content={content.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={`Manpower Supply in ${area} | Shivraj Enterprise`} />
        <meta name="twitter:description" content={content.description} />
        {schemas.map((schema) => <script key={schema["@type"]} type="application/ld+json">{JSON.stringify(schema)}</script>)}
      </Helmet>

      <section className="relative overflow-hidden bg-gradient-to-br from-shivraj-900 via-shivraj-800 to-shivraj-900 py-16 text-white md:py-24">
        <AuroraBackground intensity="bold" />
        <div className="container relative z-10 mx-auto max-w-5xl px-4 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-shivraj-100">
            <MapPin size={16} aria-hidden="true" /> {area} · Factory &amp; shift support
          </div>
          <h1 className="mb-5 text-3xl font-bold leading-tight md:text-5xl">Manpower Supply in {area}</h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-shivraj-100 md:text-xl">{content.introduction}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-white text-shivraj-900 hover:bg-shivraj-50">
              <Link to={quoteEnquiry(enquiry)}>Get a {label} Quote <ArrowRight size={18} className="ml-2" aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white">
              <a href={whatsappEnquiry(enquiry)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} className="mr-2" aria-hidden="true" /> WhatsApp for {label}</a>
            </Button>
          </div>
          <p className="mt-8 text-sm text-shivraj-100">Production helpers · Stores &amp; dispatch · Housekeeping · Applicable PF &amp; ESIC records</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container mx-auto max-w-5xl px-4">
          <Breadcrumbs items={[{ label: "Locations", to: "/locations" }, { label: area }]} />
          <Reveal className="max-w-3xl">
            <h2 className="section-title text-left">{content.heading}</h2>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">{content.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
          </Reveal>
          {content.locations && <div className="mt-12">
            <h2 className="mb-6 text-2xl font-bold text-shivraj-800 md:text-3xl">Explore each Vapi GIDC phase</h2>
            <div className="grid gap-5 sm:grid-cols-2">{content.locations.map((location) => <Link key={location.to} to={location.to} className="rounded-xl border border-shivraj-100 bg-shivraj-50 p-6 transition-shadow hover:shadow-md">
              <h3 className="mb-3 text-xl font-semibold text-shivraj-900">{location.title}</h3>
              <p className="mb-4 leading-relaxed text-muted-foreground">{location.text}</p>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-shivraj-700">View phase details <ArrowRight size={16} aria-hidden="true" /></span>
            </Link>)}</div>
          </div>}
          <div className="mt-14">
            <h2 className="mb-6 text-2xl font-bold text-shivraj-800 md:text-3xl">Where a team can help in {label}</h2>
            <Stagger className="grid gap-5 md:grid-cols-2">
              {content.tasks.map(({ title, text }) => (
                <StaggerItem key={title}><article className="h-full rounded-xl border border-shivraj-100 bg-shivraj-50 p-6">
                  <h3 className="mb-3 text-xl font-semibold text-shivraj-900">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{text}</p>
                </article></StaggerItem>
              ))}
            </Stagger>
          </div>
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <Reveal>
              <h2 className="mb-5 text-2xl font-bold text-shivraj-800 md:text-3xl">Worker roles to discuss</h2>
              <p className="mb-5 leading-relaxed text-muted-foreground">{content.roleNote}</p>
              <ul className="grid gap-3 sm:grid-cols-2">{content.roles.map((role) => <li key={role} className="flex items-start gap-2 text-foreground"><CheckCircle size={18} className="mt-0.5 flex-shrink-0 text-shivraj-600" aria-hidden="true" /><span>{role}</span></li>)}</ul>
            </Reveal>
            <Reveal className="rounded-xl border border-shivraj-100 bg-shivraj-50 p-6 md:p-7">
              <h2 className="mb-4 text-2xl font-bold text-shivraj-800">{content.siteHeading}</h2>
              <ul className="space-y-4 text-muted-foreground">{content.siteNotes.map((text) => <li key={text} className="flex items-start gap-2"><CheckCircle size={17} className="mt-1 flex-shrink-0 text-shivraj-600" aria-hidden="true" /><span>{text}</span></li>)}</ul>
            </Reveal>
          </div>
          <Reveal className="mt-12 rounded-xl border border-shivraj-100 p-6">
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold text-shivraj-800"><ShieldCheck size={26} aria-hidden="true" /> Payroll and worker records</h2>
            <p className="leading-relaxed text-muted-foreground">For workers supplied by Shivraj Enterprise, we handle payroll and applicable PF and ESIC work. Monthly wage, attendance and statutory records support your plant team’s checks. Site induction, work instructions and task authorisation remain part of your factory’s own safety process.</p>
          </Reveal>
        </div>
      </section>

      <section className="section border-y border-shivraj-100 bg-shivraj-50">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="section-title text-center">Before the first shift</h2>
          <Stagger className="mt-8 grid gap-6 md:grid-cols-3">{content.steps.map((step, index) => <StaggerItem key={step.title}><article className="h-full rounded-xl border border-shivraj-100 bg-white p-6"><span className="mb-4 block text-sm font-bold tracking-wider text-shivraj-600">STEP 0{index + 1}</span><h3 className="mb-3 text-xl font-semibold text-shivraj-900">{step.title}</h3><p className="leading-relaxed text-muted-foreground">{step.text}</p></article></StaggerItem>)}</Stagger>
          <div className="mt-9 text-center"><Button asChild variant="outline" className="border-shivraj-300 text-shivraj-800 hover:bg-shivraj-100"><Link to="/labour-cost-calculator"><Calculator size={17} className="mr-2" aria-hidden="true" /> Estimate {label} Labour Cost</Link></Button></div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-6 text-2xl font-bold text-shivraj-800 md:text-3xl">Related manpower services</h2>
          <Stagger className="grid gap-5 md:grid-cols-3">{content.related.map((service) => <StaggerItem key={service.to}><Link to={service.to} className="group block h-full rounded-xl border border-shivraj-100 p-6 transition-shadow hover:shadow-lg"><h3 className="mb-3 text-lg font-semibold text-shivraj-900">{service.title}</h3><p className="mb-4 text-sm leading-relaxed text-muted-foreground">{service.text}</p><span className="inline-flex items-center gap-1 text-sm font-medium text-shivraj-700">View service <ArrowRight size={15} aria-hidden="true" /></span></Link></StaggerItem>)}</Stagger>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-shivraj-700">
            <Link to="/locations">All service areas</Link>
            {content.slug !== "vapi-gidc-phases-1-4" && <Link to="/locations/vapi-gidc-phases-1-4">Phases 1–4 overview</Link>}
            {[1, 2, 3, 4].filter((phase) => phase !== content.phase).map((phase) => (
              <Link key={phase} to={`/locations/vapi-gidc-phase-${phase}`}>Phase {phase} manpower</Link>
            ))}
            {content.phase && <Link to="/locations/chanod-vapi">Chanod manpower</Link>}
          </div>
        </div>
      </section>
      <FaqSection title={`${area} manpower FAQs`} subtitle="Details worth checking before you book a team." items={content.faqs} />
      <section className="bg-shivraj-800 py-16 text-white">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Need workers at your {label} factory?</h2>
          <p className="mb-8 text-lg leading-relaxed text-shivraj-100">{content.closing}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-white text-shivraj-900 hover:bg-shivraj-50"><Link to={quoteEnquiry(enquiry)}>Request {label} Quote</Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"><a href="tel:+919998498311"><Phone size={18} className="mr-2" aria-hidden="true" /> Call +91 99984 98311</a></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
