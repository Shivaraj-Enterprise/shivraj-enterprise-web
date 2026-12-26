
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import AdminSocialStudio from "./pages/AdminSocialStudio";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Review from "./pages/Review";
import ReviewCard from "./pages/ReviewCard";
import Terms from "./pages/Terms";
import Locations from "./pages/Locations";
import VapiGidcPhase1 from "./pages/VapiGidcPhase1";
import VapiGidcPhase2 from "./pages/VapiGidcPhase2";
import VapiGidcPhase3 from "./pages/VapiGidcPhase3";
import VapiGidcPhase4 from "./pages/VapiGidcPhase4";
import VapiGidcPhases from "./pages/VapiGidcPhases";
import ChanodVapi from "./pages/ChanodVapi";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import GstTdsGuide from "./pages/GstTdsGuide";
import OutsourcingVsInHouse from "./pages/OutsourcingVsInHouse";
import HrComplianceChecklist from "./pages/HrComplianceChecklist";
import StatutoryComplianceGuide from "./pages/StatutoryComplianceGuide";
import ServiceDetail from "./pages/ServiceDetail";
import { servicePages } from "./data/servicePages";
import ScrollToTop from "./components/ScrollToTop";

import AdminLogin from "./pages/AdminLogin";
import AdminResetPassword from "./pages/AdminResetPassword";
import AdminSubmissions from "./pages/AdminSubmissions";
import AdminAuditLog from "./pages/AdminAuditLog";
import AdminRoles from "./pages/AdminRoles";
import AdminCompanyProfile from "./pages/AdminCompanyProfile";
import AdminBlogList from "./pages/AdminBlogList";
import AdminBlogSeo from "./pages/AdminBlogSeo";
import AdminBlogEditor from "./pages/AdminBlogEditor";
import AdminRateCard from "./pages/AdminRateCard";
import LabourCostCalculator from "./pages/LabourCostCalculator";
import Careers from "./pages/Careers";
import AdminJobApplications from "./pages/AdminJobApplications";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            {servicePages.map((p) => (
              <Route key={p.slug} path={`/services/${p.slug}`} element={<ServiceDetail slug={p.slug} />} />
            ))}
            <Route path="/contact" element={<Contact />} />
            <Route path="/review" element={<Review />} />
            <Route path="/review-card" element={<ReviewCard />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/admin/job-applications" element={<AdminJobApplications />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/labour-cost-calculator" element={<LabourCostCalculator />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/locations/vapi-gidc-phase-1" element={<VapiGidcPhase1 />} />
            <Route path="/locations/vapi-gidc-phase-2" element={<VapiGidcPhase2 />} />
            <Route path="/locations/vapi-gidc-phase-3" element={<VapiGidcPhase3 />} />
            <Route path="/locations/vapi-gidc-phase-4" element={<VapiGidcPhase4 />} />
            <Route path="/locations/vapi-gidc-phases-1-4" element={<VapiGidcPhases />} />
            <Route path="/locations/chanod-vapi" element={<ChanodVapi />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/gst-tds-manpower-supply-guide" element={<GstTdsGuide />} />
            <Route path="/blog/manpower-outsourcing-vs-in-house-hiring" element={<OutsourcingVsInHouse />} />
            <Route path="/blog/hr-compliance-checklist-vapi-gidc" element={<HrComplianceChecklist />} />
            <Route path="/blog/statutory-compliance-manpower-supply-guide" element={<StatutoryComplianceGuide />} />

            <Route path="/blog/:slug" element={<BlogPost />} />


            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/reset-password" element={<AdminResetPassword />} />
            <Route path="/admin/submissions" element={<AdminSubmissions />} />
            <Route path="/admin/audit-log" element={<AdminAuditLog />} />
            <Route path="/admin/roles" element={<AdminRoles />} />
            <Route path="/admin/company-profile" element={<AdminCompanyProfile />} />
            <Route path="/admin/blog" element={<AdminBlogList />} />
            <Route path="/admin/blog/seo" element={<AdminBlogSeo />} />
            <Route path="/admin/blog/new" element={<AdminBlogEditor />} />
            <Route path="/admin/blog/:id/edit" element={<AdminBlogEditor />} />
            <Route path="/admin/rate-card" element={<AdminRateCard />} />
            <Route path="/admin/social" element={<AdminSocialStudio />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
