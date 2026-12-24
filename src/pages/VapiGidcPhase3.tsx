import LocationManpowerPage, { type LocationManpowerContent } from "@/components/locations/LocationManpowerPage";

const content: LocationManpowerContent = {
  phase: 3,
  description: "Manpower supply in Vapi GIDC Phase 3 for plant support, material handling, housekeeping and dispatch. Discuss site induction, shifts and applicable PF/ESIC records.",
  introduction: "Before a worker enters a process area, the job and safety instructions need to be clear. For your Phase 3 plant, tell us the department, shift and site requirements—not just how many people you need.",
  heading: "A plant requirement needs a proper job brief",
  paragraphs: [
    "A helper in stores does not have the same job as someone assisting inside a chemical process area. If your Vapi GIDC Phase 3 requirement involves chemicals, pharmaceutical materials or a running plant, explain the task, exposure and supervision before we discuss the team.",
    "Shivraj Enterprise takes manpower requirements for production support, material movement, housekeeping and dispatch, as well as other Phase 3 factory work. We coordinate worker documentation and payroll. Your plant team must assess suitability for the assigned duties and complete its own induction and work authorisation before the first shift.",
  ],
  tasks: [
    { title: "Chemical and process-area support", text: "Discuss the exact duties and materials involved. Charging, transfer or cleaning work is not a general-labour assignment: it needs a suitable worker, site-specific training, the right PPE and supervision approved by your plant." },
    { title: "Pharma and controlled-area requirements", text: "Share your entry rules, gowning instructions and documentation needs. Packing or material movement in a controlled area should be agreed with your quality and production teams before deployment." },
    { title: "Stores, drums and finished goods", text: "Tell us the weights, packaging, routes and handling equipment. Drum movement and dispatch support need a planned method; hazardous-material duties require separate assessment and site authorisation." },
    { title: "Housekeeping and other plant work", text: "We also discuss general factory housekeeping and support departments. Define the work area and cleaning method first. Routine floor cleaning is different from equipment cleaning or work near a live process." },
  ],
  roles: ["Production support helpers", "Packing and finished-goods staff", "Stores and material-handling workers", "Loading and dispatch teams", "Housekeeping staff for agreed areas", "Process-area assistants after site assessment", "Maintenance helpers under plant supervision", "Shift supervisors, subject to availability"],
  roleNote: "These are categories to discuss, not a claim that every worker is trained for hazardous work. For specialist tasks, share the competence, certification and medical-fitness requirements so suitability can be checked before assignment.",
  siteHeading: "Agree these before deployment",
  siteNotes: ["Permitted duties and work areas for each role", "Site induction, PPE and emergency instructions", "Supervisor contact and shift-handover method", "Any required training, certification or fitness checks", "Gate passes and restrictions on process-area access"],
  steps: [
    { title: "Send the department’s job brief", text: "Include the duties, materials, hazards, headcount and shifts. Your safety or production contact should identify any tasks a general helper must not perform." },
    { title: "Review suitability and costs", text: "We discuss candidate requirements, availability and quotation details. Confirm any skill checks and site-entry conditions before accepting a deployment date." },
    { title: "Complete induction and reporting", text: "Your authorised plant team explains the work and safety rules before assignment. Agree who handles attendance, shift handovers and any replacement request." },
  ],
  faqs: [
    { question: "Do you take requirements from chemical and pharma plants in Phase 3?", answer: "Yes, we can discuss your manpower requirement. Send a department-wise job brief and the site’s safety, training and entry conditions. Candidate suitability and availability need to be checked for the actual duties before deployment." },
    { question: "Can a general helper carry out reactor charging or hazardous-material work?", answer: "Not simply because they have been supplied as a helper. Such work requires a task-specific assessment, appropriate competence, site training, PPE and authorisation under your plant’s procedures. Confirm those requirements separately; do not assume a general helper is qualified." },
    { question: "Can you arrange boiler or ETP support workers?", answer: "Share the exact support duties and any qualifications required. We can discuss candidates subject to suitability and availability. A support helper is not a substitute for a certified boiler operator, specialist technician or authorised person where those are required." },
    { question: "What happens before workers start their first shift?", answer: "Agree the reporting gate, documentation and supervisor contact. Your plant completes the necessary induction, task briefing and safety checks before workers enter their assigned area. Any medical-fitness or controlled-area requirements should be shared in advance." },
    { question: "Can you support rotating shifts and provide payroll records?", answer: "Send your shift roster, headcount, weekly-off pattern and expected duration so we can discuss availability and costs. For workers supplied by Shivraj Enterprise, we handle payroll and applicable PF and ESIC work, with relevant monthly records for your team’s checks." },
  ],
  related: [
    { to: "/services/manpower-supply-services", title: "Factory manpower supply", text: "Start with a department-wise requirement for your plant." },
    { to: "/services/industrial-housekeeping-services", title: "Industrial housekeeping", text: "Define cleaning areas, methods and site safety conditions." },
    { to: "/services/supervisor-manpower", title: "Supervisor manpower", text: "Discuss attendance and shift-coordination responsibilities." },
  ],
  closing: "Share your Phase 3 plant address and department-wise requirement. Include the shift roster and safety conditions, and we’ll discuss suitable manpower and a site-specific quotation.",
};

export default function VapiGidcPhase3() {
  return <LocationManpowerPage content={content} />;
}
