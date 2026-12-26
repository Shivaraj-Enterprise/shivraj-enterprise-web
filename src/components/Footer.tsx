
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.webp";
import CompanyProfileDownload from "@/components/CompanyProfileDownload";
import SocialLinks from "@/components/SocialLinks";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-shivraj-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white rounded-full p-2 flex-shrink-0">
                <img src={logo} alt="Shivraj Enterprise logo" width={40} height={40} loading="lazy" decoding="async" className="h-10 w-10 object-contain" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold">Shivraj Enterprise</h2>
            </div>
            <p className="text-shivraj-100 mb-4">
              A trusted name in manpower supply and staffing solutions with over 10+ years of experience in the industry.
            </p>
            <div className="mt-4">
              <SocialLinks iconOnly variant="dark" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-shivraj-100 hover:text-white">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-shivraj-100 hover:text-white">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="text-shivraj-100 hover:text-white">Our Services</Link>
              </li>
              <li>
                <Link to="/labour-cost-calculator" className="text-shivraj-100 hover:text-white">Labour Cost Calculator</Link>
              </li>
              <li>
                <Link to="/locations" className="text-shivraj-100 hover:text-white">Service Areas</Link>
              </li>
              <li>
                <Link to="/blog" className="text-shivraj-100 hover:text-white">News & Blog</Link>
              </li>
              <li>
                <Link to="/careers" className="text-shivraj-100 hover:text-white">Careers</Link>
              </li>
              <li>
                <Link to="/contact" className="text-shivraj-100 hover:text-white">Contact Us</Link>
              </li>
              <li>
                <Link to="/terms" className="text-shivraj-100 hover:text-white">Terms & Conditions</Link>
              </li>
              <li>
                <CompanyProfileDownload label="Company Profile (PDF)" variant="ghost" className="h-auto p-0 text-shivraj-100 hover:bg-transparent hover:text-white" />
              </li>
            </ul>
          </div>

          <nav aria-label="Footer service areas">
            <h3 className="text-xl font-semibold mb-4">Vapi GIDC & Chanod</h3>
            <ul className="space-y-2">
              <li><Link to="/locations/vapi-gidc-phase-1" className="text-shivraj-100 hover:text-white">Vapi GIDC Phase 1</Link></li>
              <li><Link to="/locations/vapi-gidc-phase-2" className="text-shivraj-100 hover:text-white">Vapi GIDC Phase 2</Link></li>
              <li><Link to="/locations/vapi-gidc-phase-3" className="text-shivraj-100 hover:text-white">Vapi GIDC Phase 3</Link></li>
              <li><Link to="/locations/vapi-gidc-phase-4" className="text-shivraj-100 hover:text-white">Vapi GIDC Phase 4</Link></li>
              <li><Link to="/locations/vapi-gidc-phases-1-4" className="text-shivraj-100 hover:text-white">Vapi GIDC Phases 1–4</Link></li>
              <li><Link to="/locations/chanod-vapi" className="text-shivraj-100 hover:text-white">Chanod, Vapi</Link></li>
              <li><Link to="/locations" className="text-shivraj-100 hover:text-white">All Service Areas</Link></li>
            </ul>
          </nav>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 mt-1 flex-shrink-0" />
                <span>Plot No. 228, A/303, Ved Vihar, Near Oswal Samaj Hall, Chharwada, Vapi, Gujarat – 396191</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 flex-shrink-0" />
                <a href="tel:+919998498311" className="hover:text-shivraj-200">+91 99984 98311</a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 flex-shrink-0" />
                <a href="mailto:shivrajenterprise1234@gmail.com" className="hover:text-shivraj-200 break-all">
                  shivrajenterprise1234@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-shivraj-700 mt-8 pt-8 text-center">
          <p className="text-sm text-shivraj-300">
            © {currentYear} Shivraj Enterprise. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
