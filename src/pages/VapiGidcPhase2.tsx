import LocationManpowerPage, { type LocationManpowerContent } from "@/components/locations/LocationManpowerPage";

const content: LocationManpowerContent = {
  phase: 2,
  description: "Factory manpower in Vapi GIDC Phase 2 for production, moulding support, packing, stores and dispatch. Discuss shifts, worker availability and a site-specific quote.",
  introduction: "A packing line needs enough hands to keep up. Stores need people ready when a vehicle arrives. Tell us where your Phase 2 factory is short of workers, and we’ll discuss the team and shift you need.",
  heading: "Start with the job, not just the headcount",
  paragraphs: [
    "“We need six helpers” is a starting point. What will they do? Feeding a production line, checking finished pieces and stacking cartons call for different instructions. Share the actual work at your Vapi GIDC Phase 2 factory so we can discuss suitable workers, rather than send the same quotation for every job.",
    "Shivraj Enterprise supports factory manpower requirements from Vapi. This includes production, packing, stores, housekeeping and loading work—not only packaging companies. Your supervisor directs the work on site; we coordinate worker onboarding, payroll, attendance records and replacement requests.",
  ],
  tasks: [
    { title: "Moulding and production support", text: "For plastic or component production, discuss finished-piece collection, sorting and trimming work. Machine feeding and any work near moving parts need clear instructions and approval from your plant supervisor." },
    { title: "Packing and carton work", text: "Folding, labelling, counting and stacking can become a bottleneck when orders change. Tell us the product, packing method and shift target so the requirement is clear before workers report." },
    { title: "Stores and vehicle dispatch", text: "A loading team needs to know what is moving, how heavy it is and where it goes. Share carton or bag weights, handling equipment and vehicle timings when asking for stores or dispatch support." },
    { title: "Other Phase 2 factory departments", text: "Assembly, general production and housekeeping requirements are welcome too. We discuss the duties and working conditions of your department, whether you need a small team or support across shifts." },
  ],
  roles: ["Production and assembly helpers", "Moulding-line support workers", "Sorting, trimming and finishing helpers", "Packing, labelling and carton-folding staff", "Stores and material-handling workers", "Loading, unloading and dispatch teams", "Industrial housekeeping staff", "Shift supervisors, subject to availability"],
  roleNote: "Let us know whether you need a helper working under instruction or an operator with experience on a particular machine. Those are different jobs, and the quotation should reflect that.",
  siteHeading: "Useful details for your quotation",
  siteNotes: ["Factory address and reporting gate in Phase 2", "Headcount by department and shift", "Product, machine or packing task involved", "Lifting weights, PPE and any required experience", "Start date, weekly off and expected duration"],
  steps: [
    { title: "Describe one normal shift", text: "Tell us what workers will handle, who gives instructions and when they report. Include breaks, shift timings and any increase in work around dispatch." },
    { title: "Check the rate and availability", text: "We discuss the worker category and site conditions before preparing a quotation. Ask for the wage, applicable statutory costs and service-charge breakdown." },
    { title: "Agree the reporting arrangements", text: "Confirm the gate, supervisor contact and induction requirements before deployment. For an absence or extra shift, contact us to check replacement availability." },
  ],
  faqs: [
    { question: "Is Phase 2 manpower only for packaging factories?", answer: "No. We also take requirements for production, assembly, moulding support, stores, loading and factory housekeeping. Share your industry and actual duties; packaging is one example, not a restriction." },
    { question: "Can you arrange experienced moulding machine operators?", answer: "Tell us the machine type, material, duties and experience required. We will check suitable candidates and availability. A helper should not be treated as an experienced operator or assigned independent machine operation without the required assessment and authorisation." },
    { question: "Can I ask for workers for just one shift?", answer: "Yes. Send the headcount, shift timing, start date and expected duration. We can discuss a single-shift requirement or a roster covering multiple shifts, with availability and terms confirmed in the quotation." },
    { question: "How soon can workers reach my Phase 2 factory?", answer: "Contact us with your exact address and requirement. We need to check worker availability, screening and site-entry arrangements before confirming a reporting time. Urgent requests are welcome, but this page does not promise a fixed arrival time." },
    { question: "What should I send to get a useful quotation?", answer: "Include your Phase 2 factory address, department, duties, headcount, shift hours and start date. Mention machine experience, lifting work or PPE requirements. That helps us quote for the actual job rather than a general worker count." },
  ],
  related: [
    { to: "/services/manpower-supply-services", title: "Factory manpower supply", text: "Discuss workers for your production and support departments." },
    { to: "/services/skilled-operator-labour", title: "Skilled operator labour", text: "Specify the machine and experience your operator needs." },
    { to: "/services/loading-unloading-material-handling", title: "Loading and material handling", text: "Plan manpower around your stores and dispatch work." },
  ],
  closing: "Send the factory address, work involved and shift timing. If you already know the headcount, include it. We’ll check availability and discuss a quotation for your Phase 2 site.",
};

export default function VapiGidcPhase2() {
  return <LocationManpowerPage content={content} />;
}
