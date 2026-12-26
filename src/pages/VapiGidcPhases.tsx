import LocationManpowerPage, { type LocationManpowerContent } from "@/components/locations/LocationManpowerPage";

const content: LocationManpowerContent = {
  area: "Vapi GIDC Phases 1–4",
  slug: "vapi-gidc-phases-1-4",
  shortLabel: "Phases 1–4",
  description: "Manpower supply across Vapi GIDC Phases 1–4. Plan factory helpers, stores, dispatch and housekeeping by site and shift with Shivraj Enterprise.",
  introduction: "One factory may need helpers for tomorrow’s shift. Another may need a regular team across two sites. Share the work, factory addresses and reporting times so we can discuss each requirement clearly.",
  heading: "One enquiry, with the details for each factory",
  paragraphs: [
    "If your company has units in more than one Vapi GIDC phase, a single headcount can hide important differences. A stores helper at one gate may not be suitable for production work at another. Give us a separate list of duties, shift hours and worker numbers for each address.",
    "Shivraj Enterprise welcomes manpower enquiries from all types of factories across Phases 1–4. Engineering, chemicals, pharmaceuticals, plastics, paper and packaging requirements are welcome. We discuss the actual job and site conditions rather than assuming the work from your industry name.",
  ],
  locations: [
    { to: "/locations/vapi-gidc-phase-1", title: "Vapi GIDC Phase 1", text: "Discuss workshop assistance, production helpers and stores requirements at your Phase 1 unit." },
    { to: "/locations/vapi-gidc-phase-2", title: "Vapi GIDC Phase 2", text: "Plan line support, finishing, packing and dispatch around your factory’s actual workload." },
    { to: "/locations/vapi-gidc-phase-3", title: "Vapi GIDC Phase 3", text: "Define permitted tasks, restricted areas and induction needs before assigning plant support workers." },
    { to: "/locations/vapi-gidc-phase-4", title: "Vapi GIDC Phase 4", text: "Share shift-wise production, material-handling and housekeeping duties for your Phase 4 site." },
  ],
  tasks: [
    { title: "Production and finishing", text: "List the duties at each workstation, including sorting, feeding or collecting finished goods. Machine operation needs a separate skills assessment and your site’s authorisation." },
    { title: "Stores and dispatch", text: "Include the material, weights, handling equipment and truck timings. Workers moving cartons and workers handling drums may need different preparation." },
    { title: "Factory housekeeping", text: "Identify the cleaning areas and safe access times. Chemical spills, confined spaces and work near running equipment are not routine cleaning tasks." },
    { title: "More than one site or shift", text: "Send a roster for each factory with its gate and supervisor contact. Agree reporting arrangements, weekly offs and replacement handling before confirming coverage." },
  ],
  roles: ["Production helpers", "Sorting and finishing workers", "Packing and assembly helpers", "Stores assistants", "Loading and unloading teams", "Factory housekeeping staff", "Workshop support helpers", "Shift supervisors, subject to availability"],
  roleNote: "Tell us which jobs need experience, training or certification. General helpers cannot replace qualified operators or technicians. Worker suitability and availability are checked for the assigned duties.",
  siteHeading: "Keep each site’s requirement separate",
  siteNotes: ["Phase number, full factory address and reporting gate", "Department, duties and headcount for each shift", "Start date, contract duration and weekly-off pattern", "Site supervisor, induction and PPE requirements", "Equipment, restricted areas and skills needed"],
  steps: [
    { title: "Send the site-wise list", text: "Use one enquiry for all your units, but break the requirement down by address, department and shift. Mention temporary peaks separately from regular staffing." },
    { title: "Review availability and costs", text: "We discuss suitable worker categories and availability. Check the wage basis, applicable statutory costs and service charge for each requirement before agreeing the quotation." },
    { title: "Confirm reporting arrangements", text: "Agree the reporting date and time for each site, with a supervisor contact and induction plan. Keep attendance and any change requests clear from the first shift." },
  ],
  faqs: [
    { question: "Can I send one manpower enquiry for factories in different phases?", answer: "Yes. Include a separate address, headcount, duties and shift roster for every site in Vapi GIDC Phases 1–4. We can discuss them together while checking suitability, availability and costs for each requirement." },
    { question: "Do you supply manpower only to particular industries?", answer: "No. Enquiries from all factory industries are welcome. The duties, experience needed and site conditions determine the staffing discussion, not an industry label alone." },
    { question: "Will the same rate apply at every factory?", answer: "Do not assume one rate covers every role or site. Worker category, hours, duties and applicable costs need to be agreed. Send the site-wise details so the quotation reflects the actual requirement." },
    { question: "Can workers move between our units during a shift?", answer: "Any movement needs to be agreed in advance, including transport, working hours, site-entry rules and induction. Do not assume workers assigned to one factory are authorised to work at another." },
    { question: "How quickly can a team report?", answer: "Share the required start date, shift time and duties. We check worker availability and your site-entry arrangements before confirming a reporting time. There is no fixed arrival guarantee." },
  ],
  related: [
    { to: "/services/manpower-supply-services", title: "Factory manpower supply", text: "Discuss regular and temporary staffing by department." },
    { to: "/services/industrial-housekeeping-services", title: "Industrial housekeeping", text: "Define cleaning duties and safe access around production." },
    { to: "/services/loading-unloading-material-handling", title: "Loading and material handling", text: "Plan workers around the material and loading schedule." },
  ],
  closing: "Send the factory addresses, phase numbers and shift-wise headcount. Add a short description of the work at each unit so we can discuss a clear, site-specific quotation.",
};

export default function VapiGidcPhases() {
  return <LocationManpowerPage content={content} />;
}