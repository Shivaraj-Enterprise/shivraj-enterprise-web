import { Link } from "react-router-dom";
import { Calculator, Clock, Factory, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion";
import { quoteEnquiry, serviceEnquiry, whatsappEnquiry } from "@/lib/enquiryLinks";

const ZONES = [
  {
    name: "Chanod & Chanod Colony",
    shortLabel: "Chanod",
    area: "PIN 396195 · Dungra–Chanod Belt",
    dispatch: "Under 10 min dispatch",
    industries: "Packaging lines, assembly units, MSMEs & factory housekeeping",
    roles: "Packing gangs, sorting helpers, assembly staff & shift cleaners from local worker clusters.",
    enquiryArea: "Chanod, Vapi (396195)",
    path: "/locations/chanod-vapi",
  },
  {
    name: "Vapi GIDC Phase 1",
    shortLabel: "Phase 1",
    area: "GIDC Office Road & Fire Station Belt",
    dispatch: "10–15 min dispatch",
    industries: "Light engineering, fabrication, electrical assembly & tool rooms",
    roles: "Machine operators, lathe/milling helpers, fabrication assistants & workshop support.",
    enquiryArea: "Vapi GIDC Phase 1",
    path: "/locations/vapi-gidc-phase-1",
  },
  {
    name: "Vapi GIDC Phase 2",
    shortLabel: "Phase 2",
    area: "Imran Nagar & Chala Road Corridor",
    dispatch: "10–15 min dispatch",
    industries: "MSMEs, plastic injection moulding & corrugated box packaging",
    roles: "Moulding helpers, carton packing teams, machine feeders & warehouse dispatch staff.",
    enquiryArea: "Vapi GIDC Phase 2",
    path: "/locations/vapi-gidc-phase-2",
  },
  {
    name: "Vapi GIDC Phase 3",
    shortLabel: "Phase 3",
    area: "Chemical & Pharmaceutical Hub",
    dispatch: "10–15 min dispatch",
    industries: "Specialty chemicals, bulk drugs, pigments & pharma plants",
    roles: "PPE-trained helpers, reactor charging assistants, ETP support & 3-shift plant crews.",
    enquiryArea: "Vapi GIDC Phase 3",
    path: "/locations/vapi-gidc-phase-3",
  },
  {
    name: "Vapi GIDC Phase 4",
    shortLabel: "Phase 4",
    area: "NH-48 & Koparli Heavy Industrial Belt",
    dispatch: "15 min dispatch",
    industries: "Paper mills, heavy fabrication & continuous process plants",
    roles: "24/7 rotating shift operators, boiler helpers & container loading/unloading gangs.",
    enquiryArea: "Vapi GIDC Phase 4",
    path: "/locations/vapi-gidc-phase-4",
  },
] as const;

const HIGHLIGHTS = [
  {
    icon: Clock,
    title: "10–15 Min Emergency Backup",
    text: "Local Vapi office & Chanod worker pools cut shift-gap delays.",
  },
  {
    icon: ShieldCheck,
    title: "100% PF & ESIC Compliance",
    text: "Monthly challans, wage registers & zero labour-audit risk.",
  },
  {
    icon: Factory,
    title: "Day-One PPE & Floor Ready",
    text: "Safety-briefed helpers, operators & gangs for all 3 shifts.",
  },
] as const;

export default function VapiGidcSpotlight() {
  const beltMessage =
    "Hello Shivraj Enterprise, we need factory manpower in Vapi GIDC (Phase 1–4 / Chanod). Please share daily rate breakdown and worker availability.";

  return (
    <section className="section bg-white border-y border-shivraj-100">
      <div className="container mx-auto px-4">
        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="section-title">
            Vapi GIDC (Phases 1–4) &amp; Chanod Core Industrial Coverage
          </h2>
          <p className="section-subtitle">
            Located directly inside Vapi GIDC, we deploy verified, PF &amp; ESIC-compliant
            workforce gangs and emergency shift replacements to any plant gate in 10–15 minutes.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-start gap-3 rounded-xl bg-shivraj-50 border border-shivraj-100 p-4"
            >
              <div className="w-10 h-10 rounded-lg bg-shivraj-700 text-white flex items-center justify-center flex-shrink-0">
                <Icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-shivraj-900 text-base">{title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ZONES.map((zone, i) => (
            <Reveal key={zone.name} delay={i * 0.06} className="h-full">
              <article className="flex flex-col justify-between h-full rounded-xl bg-card border border-shivraj-100 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-shivraj-900 flex items-center gap-1.5">
                      <MapPin size={18} className="text-shivraj-600 flex-shrink-0" />
                      <span>{zone.name}</span>
                    </h3>
                    <span className="text-xs font-medium text-shivraj-700 bg-shivraj-50 border border-shivraj-200 rounded-full px-2.5 py-0.5 whitespace-nowrap">
                      {zone.dispatch}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-shivraj-600 mb-3">{zone.area}</p>
                  <p className="text-sm font-medium text-foreground mb-1.5">{zone.industries}</p>
                  <p className="text-sm text-muted-foreground mb-5">{zone.roles}</p>
                </div>
                <div className="flex flex-col gap-2">
                  {"path" in zone && (
                    <Button
                      asChild
                      size="sm"
                      className="w-full bg-shivraj-700 text-white hover:bg-shivraj-800"
                    >
                      <Link to={zone.path}>Explore {zone.shortLabel} Manpower</Link>
                    </Button>
                  )}
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="w-full border-shivraj-200 text-shivraj-800 hover:bg-shivraj-50"
                  >
                    <a
                      href={whatsappEnquiry(serviceEnquiry("Factory Manpower", zone.enquiryArea))}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={15} className="mr-2" />
                      WhatsApp for {zone.shortLabel}
                    </a>
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.3} className="h-full">
            <div className="flex flex-col justify-between h-full rounded-xl bg-shivraj-900 text-white p-6 shadow-sm">
              <div>
                <h3 className="text-xl font-bold mb-2">
                  Need Manpower in Chanod or Phases 1–4?
                </h3>
                <p className="text-sm text-shivraj-100 mb-5">
                  Get a daily wage breakdown, statutory compliance sheet, and shift worker
                  availability for your Vapi GIDC plant in 10 minutes.
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                <Button asChild variant="outline" className="w-full border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white">
                  <Link to="/locations/vapi-gidc-phases-1-4">Explore Phases 1–4 Manpower</Link>
                </Button>
                <Button asChild className="w-full bg-white text-shivraj-900 hover:bg-shivraj-50">
                  <a href={whatsappEnquiry(beltMessage)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} className="mr-2" />
                    Instant WhatsApp Quote
                  </a>
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  >
                    <Link to={quoteEnquiry(beltMessage)}>Request Quote</Link>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  >
                    <Link to="/labour-cost-calculator">
                      <Calculator size={14} className="mr-1.5" />
                      Cost Calc
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}