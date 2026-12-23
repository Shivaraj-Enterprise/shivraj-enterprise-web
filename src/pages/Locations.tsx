import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { CheckCircle, MapPin, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import LocationMap from "@/components/contact/LocationMap";
import { Button } from "@/components/ui/button";
import AuroraBackground from "@/components/three/AuroraBackground";
import BlurText from "@/components/reactbits/BlurText";
import { Stagger, StaggerItem } from "@/components/motion";
import IndustrialAreas from "@/components/services/IndustrialAreas";
import WhatsAppQuickEnquiry from "@/components/services/WhatsAppQuickEnquiry";
import VapiGidcSpotlight from "@/components/locations/VapiGidcSpotlight";
import { serviceEnquiry, whatsappEnquiry } from "@/lib/enquiryLinks";

const Locations = () => {
  return (
    <Layout>
      <Helmet>
        <title>Manpower in Vapi, Sarigam, Daman & Silvassa | Shivraj</title>
        <meta
          name="description"
          content="Industrial manpower and housekeeping in Vapi GIDC, Sarigam, Umbergaon, Silvassa and Daman. Discuss workers, shifts and compliance with Shivraj Enterprise."
        />
        <link rel="canonical" href="https://shivraj-enterprise.lovable.app/locations" />
        <meta property="og:title" content="Service Areas in Vapi GIDC – Shivraj Enterprise" />
        <meta property="og:description" content="Manpower & housekeeping coverage across Vapi GIDC and nearby villages." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Shivraj Enterprise",
            areaServed: [
              "Vapi GIDC", "Chala", "Balitha", "Chhiri", "Salvav", "Chharwada",
              "Daman", "Dadra and Nagar Haveli", "Valsad",
              "Sarigam GIDC", "Umbergaon", "Silvassa",
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Plot No. 228, A/303, Ved Vihar, Chharwada",
              addressLocality: "Vapi",
              addressRegion: "Gujarat",
              postalCode: "396191",
              addressCountry: "IN",
            },
          })}
        </script>
      </Helmet>

      <section className="relative overflow-hidden bg-gradient-to-br from-shivraj-900 via-shivraj-800 to-shivraj-900 text-white py-20">
        <AuroraBackground intensity="bold" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur ring-2 ring-white/20 mb-4">
            <MapPin size={32} />
          </div>
          <BlurText as="h1" text="Our Service Areas" className="text-3xl md:text-5xl font-bold mb-4" />
          <p className="text-lg md:text-xl text-shivraj-100 max-w-3xl mx-auto">
            Reliable manpower & housekeeping across Vapi GIDC, surrounding villages and pin codes of Valsad District, Gujarat.
          </p>
        </div>
      </section>

      <VapiGidcSpotlight />

      <section className="section bg-shivraj-50">
        <div className="container mx-auto px-4">
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8" gap={0.12}>
            <StaggerItem className="bg-white rounded-lg p-6 shadow-sm border border-shivraj-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-xl font-semibold text-shivraj-800 mb-4">Vapi GIDC Industrial Phases We Serve</h2>
              <ul className="space-y-3 text-gray-700">
                <li><strong>Phase 1</strong> — GIDC Office Road area; chemicals & light engineering.</li>
                <li><strong>Phase 2</strong> — Imran Nagar / Chala Road; MSME and mixed industrial units.</li>
                <li><strong>Phase 3</strong> — Major chemical & pharmaceutical hub (Aarti Industries, Accra Pac, Dipak Engineering).</li>
                <li><strong>Phase 4</strong> — Large manufacturing units and varied industries.</li>
              </ul>
            </StaggerItem>

            <StaggerItem className="bg-white rounded-lg p-6 shadow-sm border border-shivraj-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-xl font-semibold text-shivraj-800 mb-4">Villages & Areas Covered Near Vapi</h2>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-gray-700">
                {["Ambheti","Balitha","Chala","Chandor","Chhiri","Karaya","Koparli","Morai","Mota Pondha","Namdha","Ozar","Pandor","Rata","Salvav","Vatar","Chanod","Chharwada","Dabhel","Dungra","Karvad","Chanvai"].map((v) => (
                  <div key={v} className="flex items-center"><CheckCircle size={14} className="text-shivraj-600 mr-2 flex-shrink-0" />{v}</div>
                ))}
              </div>
            </StaggerItem>

            <StaggerItem className="bg-white rounded-lg p-6 shadow-sm border border-shivraj-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-xl font-semibold text-shivraj-800 mb-4">Pin Codes We Operate In</h2>
              <ul className="space-y-2 text-gray-700">
                <li><strong>396195</strong> — Chanod Colony / GIDC Area / Gunjan</li>
                <li><strong>396191</strong> — Vapi / Chhiri / Balitha</li>
                <li><strong>396030</strong> — Chharwada</li>
                <li><strong>396415</strong> — Dabhel</li>
                <li><strong>396193</strong> — Dungra / Karvad</li>
                <li><strong>396020</strong> — Chanvai</li>
              </ul>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <IndustrialAreas />
      <WhatsAppQuickEnquiry title="Quick manpower enquiry for your area" />
      <LocationMap />

      <section className="py-16 bg-shivraj-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need manpower in your area?</h2>
          <p className="text-shivraj-100 mb-6 max-w-2xl mx-auto">
            Get a quote within 24 hours for any location across Vapi GIDC and surrounding districts.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-white text-shivraj-800 hover:bg-shivraj-50">
              <Link to="/contact">Request a Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white">
              <a href={whatsappEnquiry(serviceEnquiry("Industrial Manpower", "the Vapi industrial belt"))} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} className="mr-2" />WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Locations;
