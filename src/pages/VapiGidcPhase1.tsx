import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calculator,
  CheckCircle,
  Clock,
  Cog,
  Factory,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import Layout from "@/components/Layout";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import AuroraBackground from "@/components/three/AuroraBackground";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { quoteEnquiry, serviceEnquiry, whatsappEnquiry } from "@/lib/enquiryLinks";

const SITE = "https://shivraj-enterprise.lovable.app";
const PAGE_PATH = "/locations/vapi-gidc-phase-1";
const PAGE_URL = `${SITE}${PAGE_PATH}`;
const AREA = "Vapi GIDC Phase 1";
const ENQUIRY = serviceEnquiry("Factory Manpower", AREA);

const industries = [
  {
    icon: Cog,
    title: "Engineering & fabrication",
    text: "Workshop and production support for fabrication, sheet-metal and general engineering units.",
  },
  {
    icon: Wrench,
    title: "Machine shops & tool rooms",
    text: "Operators and helpers for lathe, milling, drilling, CNC and tool-room work, matched to your requirement.",
  },
  {
    icon: Zap,
    title: "Electrical & assembly units",
    text: "Assembly line helpers, material feeders and production support for electrical and light engineering work.",
  },
  {
    icon: Factory,
    title: "Other Phase 1 factories",
    text: "Flexible manpower for manufacturing, stores, dispatch and facility support across the Phase 1 industrial belt.",
  },
];

const roles = [
  "Machine operators and production helpers",
  "Lathe, milling, drilling and CNC support staff",
  "Fitters and fabrication assistants",
  "Assembly line workers and material feeders",
  "Grinding, deburring and finishing helpers",
  "Stores, warehouse and material handling staff",
  "Loading, unloading and dispatch support",
  "Industrial housekeeping staff and shift supervisors",
];

const faqs = [
  {
    question: "Do you supply factory manpower specifically in Vapi GIDC Phase 1?",
    answer:
      "Yes. This page is for factories, workshops and warehouses in Vapi GIDC Phase 1, including the GIDC Office Road and Fire Station belt. Share your exact factory address, role and shift requirement so we can confirm worker availability for your site.",
  },
  {
    question: "How quickly can workers be arranged in Phase 1?",
    answer:
      "For standard helper, operator-support, housekeeping and material-handling roles, mobilisation is usually possible within 24 to 48 hours, subject to screening and availability. For an urgent shift gap, contact us directly and we will confirm the earliest practical replacement rather than promise an unchecked arrival time.",
  },
  {
    question: "Can you provide workers for 8-hour and 12-hour shifts?",
    answer:
      "Yes. We can quote for 8-hour, 12-hour and rotational shift patterns. Tell us the shift timing, weekly off, headcount and expected contract duration so the quotation matches your actual roster.",
  },
  {
    question: "Who handles PF, ESIC and wage records for supplied workers?",
    answer:
      "For workers supplied by Shivraj Enterprise, we handle the applicable payroll, PF, ESIC and wage-compliance work and provide the relevant monthly records. Your plant team can review the documentation as part of its principal-employer checks.",
  },
  {
    question: "Can we start with a small team and increase headcount later?",
    answer:
      "Yes. You can begin with a requirement for one line, one shift or a specific workshop function and discuss additional headcount as production changes. Rates and availability depend on the role, skill level, shift and site conditions.",
  },
];

const relatedServices = [
  {
    to: "/services/manpower-supply-services",
    title: "Manpower Supply Services",
    text: "Screened workers for production, stores, housekeeping and shift support.",
  },
  {
    to: "/services/skilled-operator-labour",
    title: "Skilled Operator Labour",
    text: "Machine and process operators matched to your equipment and industry.",
  },
  {
    to: "/services/fitter-labour",
    title: "Fitter Labour",
    text: "Mechanical fitters and maintenance support for plant and workshop work.",
  },
];

export default function VapiGidcPhase1() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Manpower Supply in Vapi GIDC Phase 1",
    serviceType: "Industrial manpower supply",
    description:
      "Factory manpower supply for engineering, fabrication, machine shops, assembly and other industrial units in Vapi GIDC Phase 1.",
    url: PAGE_URL,
    provider: {
      "@type": "LocalBusiness",
      name: "Shivraj Enterprise",
      url: SITE,
      telephone: "+91-99984-98311",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plot No. 228, A/303, Ved Vihar, Chharwada",
        addressLocality: "Vapi",
        addressRegion: "Gujarat",
        postalCode: "396191",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "Place",
      name: AREA,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE}/locations` },
      { "@type": "ListItem", position: 3, name: AREA, item: PAGE_URL },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <Layout>
      <Helmet>
        <title>Manpower Supply in Vapi GIDC Phase 1 | Shivraj</title>
        <meta
          name="description"
          content="Factory manpower supply in Vapi GIDC Phase 1 for engineering, fabrication, machine shops and assembly units. Ask about workers, shifts and PF/ESIC compliance."
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content="Manpower Supply in Vapi GIDC Phase 1 | Shivraj Enterprise" />
        <meta
          property="og:description"
          content="Local factory manpower, operators, helpers, fitters and housekeeping staff for Vapi GIDC Phase 1. Request a shift-wise quotation."
        />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Manpower Supply in Vapi GIDC Phase 1 | Shivraj Enterprise" />
        <meta
          name="twitter:description"
          content="Industrial manpower for Phase 1 factories, workshops and warehouses. Enquire by WhatsApp or request a quotation."
        />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <section className="relative overflow-hidden bg-gradient-to-br from-shivraj-900 via-shivraj-800 to-shivraj-900 py-16 text-white md:py-24">
        <AuroraBackground intensity="bold" />
        <div className="container relative z-10 mx-auto max-w-5xl px-4 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-shivraj-100">
            <MapPin size={16} aria-hidden="true" />
            GIDC Office Road &amp; Fire Station Belt
          </div>
          <h1 className="mb-5 text-3xl font-bold leading-tight md:text-5xl">
            Manpower Supply in Vapi GIDC Phase 1
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-shivraj-100 md:text-xl">
            Screened factory workers, operators, fitters, helpers and housekeeping staff for Phase 1 units—with shift-wise deployment and statutory compliance handled by Shivraj Enterprise.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-white text-shivraj-900 hover:bg-shivraj-50">
              <Link to={quoteEnquiry(ENQUIRY)}>
                Get a Phase 1 Quote
                <ArrowRight size={18} className="ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <a href={whatsappEnquiry(ENQUIRY)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} className="mr-2" aria-hidden="true" />
                WhatsApp for Phase 1
              </a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-shivraj-100">
            <span className="inline-flex items-center gap-2">
              <Clock size={16} aria-hidden="true" /> Local response for urgent shift gaps
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={16} aria-hidden="true" /> PF &amp; ESIC records
            </span>
            <span className="inline-flex items-center gap-2">
              <Users size={16} aria-hidden="true" /> 8-hour &amp; 12-hour shifts
            </span>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container mx-auto max-w-5xl px-4">
          <Breadcrumbs items={[{ label: "Locations", to: "/locations" }, { label: AREA }]} />
          <Reveal className="max-w-3xl">
            <h2 className="section-title text-left">A local manpower partner for Phase 1 factories</h2>
            <div className="space-y-4 text-lg leading-relaxed text-gray-700">
              <p>
                Phase 1 factories need more than a worker count. A machine shop may need helpers who understand shop-floor discipline, while an assembly unit may need a reliable team for a changing production roster. Shivraj Enterprise supplies manpower against your actual role, shift and site requirement.
              </p>
              <p>
                Our Vapi-based team supports factories around the GIDC Office Road and Fire Station belt with recruitment, worker documentation, payroll and applicable PF and ESIC compliance. You direct the daily work at your site; we manage the employment records and remain available for attendance and replacement coordination.
              </p>
            </div>
          </Reveal>

          <div className="mt-14">
            <h2 className="mb-6 text-2xl font-bold text-shivraj-800 md:text-3xl">Industries we support in Phase 1</h2>
            <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {industries.map(({ icon: Icon, title, text }) => (
                <StaggerItem key={title}>
                  <article className="h-full rounded-xl border border-shivraj-100 bg-shivraj-50 p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-shivraj-700 text-white">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold text-shivraj-900">{title}</h3>
                    <p className="leading-relaxed text-gray-600">{text}</p>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <Reveal>
              <h2 className="mb-5 text-2xl font-bold text-shivraj-800 md:text-3xl">Worker categories for your factory</h2>
              <p className="mb-5 leading-relaxed text-gray-600">
                Tell us the machine, process or department involved. We will match the worker category to the job instead of treating every factory requirement as general labour.
              </p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {roles.map((role) => (
                  <li key={role} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle size={18} className="mt-0.5 flex-shrink-0 text-shivraj-600" aria-hidden="true" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="rounded-xl border border-shivraj-100 bg-shivraj-50 p-6 md:p-7">
              <div className="mb-4 flex items-center gap-3">
                <ShieldCheck className="text-shivraj-700" size={26} aria-hidden="true" />
                <h2 className="text-2xl font-bold text-shivraj-800">Compliance support</h2>
              </div>
              <ul className="space-y-3 text-gray-700">
                {[
                  "Worker onboarding and identity documentation",
                  "Attendance, wage and payroll records",
                  "Applicable PF and ESIC deductions and deposits",
                  "Monthly compliance records for client verification",
                  "GST-compliant invoicing for supplied services",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle size={17} className="mt-1 flex-shrink-0 text-shivraj-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-y border-shivraj-100 bg-shivraj-50">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="mb-10 text-center">
            <h2 className="section-title">From requirement to deployment</h2>
            <p className="section-subtitle">A clear process for your Phase 1 factory, workshop or warehouse.</p>
          </div>
          <Stagger className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Share your requirement",
                text: "Tell us the role, headcount, factory location, shift, start date and any machine or PPE requirements.",
              },
              {
                step: "02",
                title: "Receive a clear quotation",
                text: "We confirm the suitable worker category, availability and rate against your shift and site conditions.",
              },
              {
                step: "03",
                title: "Deploy and stay supported",
                text: "Screened workers report after onboarding, with attendance, replacements and compliance coordination continuing after deployment.",
              },
            ].map((item) => (
              <StaggerItem key={item.step}>
                <article className="h-full rounded-xl border border-shivraj-100 bg-white p-6 shadow-sm">
                  <span className="mb-4 block text-sm font-bold tracking-wider text-shivraj-600">STEP {item.step}</span>
                  <h3 className="mb-3 text-xl font-semibold text-shivraj-900">{item.title}</h3>
                  <p className="leading-relaxed text-gray-600">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-9 text-center">
            <Button asChild variant="outline" className="border-shivraj-300 text-shivraj-800 hover:bg-shivraj-100">
              <Link to="/labour-cost-calculator">
                <Calculator size={17} className="mr-2" aria-hidden="true" />
                Estimate Phase 1 Labour Cost
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-6 text-2xl font-bold text-shivraj-800 md:text-3xl">Related manpower services</h2>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {relatedServices.map((service) => (
              <StaggerItem key={service.to}>
                <Link
                  to={service.to}
                  className="group block h-full rounded-xl border border-shivraj-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-shivraj-300 hover:shadow-lg"
                >
                  <h3 className="mb-2 text-lg font-semibold text-shivraj-900 group-hover:text-shivraj-600">{service.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-gray-600">{service.text}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-shivraj-700">
                    View service <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <FaqSection
        title="Vapi GIDC Phase 1 manpower FAQs"
        subtitle="Practical answers for factories planning their next worker requirement."
        items={faqs}
      />

      <section className="bg-shivraj-800 py-16 text-white">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Need workers at your Phase 1 factory?</h2>
          <p className="mb-8 text-lg leading-relaxed text-shivraj-100">
            Send your role, headcount, shift and start date. We will confirm availability and prepare a quotation for your site.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-white text-shivraj-900 hover:bg-shivraj-50">
              <Link to={quoteEnquiry(ENQUIRY)}>Request Phase 1 Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <a href="tel:+919998498311">
                <Phone size={18} className="mr-2" aria-hidden="true" /> Call +91 99984 98311
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <a href={whatsappEnquiry(ENQUIRY)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} className="mr-2" aria-hidden="true" /> WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
