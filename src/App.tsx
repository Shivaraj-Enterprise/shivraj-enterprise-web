import { lazy, Suspense } from "react";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
const AdminSocialStudio = lazy(() => import("./pages/AdminSocialStudio"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const Review = lazy(() => import("./pages/Review"));
const ReviewCard = lazy(() => import("./pages/ReviewCard"));
const Terms = lazy(() => import("./pages/Terms"));
const Locations = lazy(() => import("./pages/Locations"));
const VapiGidcPhase1 = lazy(() => import("./pages/VapiGidcPhase1"));
const VapiGidcPhase2 = lazy(() => import("./pages/VapiGidcPhase2"));
const VapiGidcPhase3 = lazy(() => import("./pages/VapiGidcPhase3"));
const VapiGidcPhase4 = lazy(() => import("./pages/VapiGidcPhase4"));
const VapiGidcPhases = lazy(() => import("./pages/VapiGidcPhases"));
const ChanodVapi = lazy(() => import("./pages/ChanodVapi"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const GstTdsGuide = lazy(() => import("./pages/GstTdsGuide"));
const OutsourcingVsInHouse = lazy(() => import("./pages/OutsourcingVsInHouse"));
const HrComplianceChecklist = lazy(() => import("./pages/HrComplianceChecklist"));
const StatutoryComplianceGuide = lazy(() => import("./pages/StatutoryComplianceGuide"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
import { servicePages } from "./data/servicePages";
import ScrollToTop from "./components/ScrollToTop";

const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminResetPassword = lazy(() => import("./pages/AdminResetPassword"));
const AdminSubmissions = lazy(() => import("./pages/AdminSubmissions"));
const AdminAuditLog = lazy(() => import("./pages/AdminAuditLog"));
const AdminRoles = lazy(() => import("./pages/AdminRoles"));
const AdminCompanyProfile = lazy(() => import("./pages/AdminCompanyProfile"));
const AdminBlogList = lazy(() => import("./pages/AdminBlogList"));
const AdminBlogSeo = lazy(() => import("./pages/AdminBlogSeo"));
const AdminBlogEditor = lazy(() => import("./pages/AdminBlogEditor"));
const AdminRateCard = lazy(() => import("./pages/AdminRateCard"));
const LabourCostCalculator = lazy(() => import("./pages/LabourCostCalculator"));
const Careers = lazy(() => import("./pages/Careers"));
const AdminJobApplications = lazy(() => import("./pages/AdminJobApplications"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<div role="status" className="flex min-h-screen items-center justify-center bg-background text-foreground">Loading page...</div>}>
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
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
