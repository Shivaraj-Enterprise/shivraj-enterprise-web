import LocationManpowerPage, { type LocationManpowerContent } from "@/components/locations/LocationManpowerPage";

const content: LocationManpowerContent = {
  phase: 4,
  description: "Factory manpower in Vapi GIDC Phase 4 for production support, stores, loading and housekeeping. Share your shift roster and duties for a site-specific quotation.",
  introduction: "A night shift short of helpers and a dispatch bay waiting for a truck need different arrangements. Tell us which part of your Phase 4 factory needs support, and when the team should report.",
  heading: "Plan the work around your shift roster",
  paragraphs: [
    "At a factory running more than one shift, the requirement is not just a total headcount. You need to know who reports at each changeover, how weekly offs are covered and which jobs need experienced workers. Send us your Vapi GIDC Phase 4 roster with the duties for each department.",
    "Shivraj Enterprise discusses manpower for all types of Phase 4 factories. Production support, fabrication assistance, stores, dispatch and housekeeping are some of the jobs we can review. Paper, engineering or other manufacturing requirements are welcome; the actual task and site conditions matter more than the industry label.",
  ],
  tasks: [
    { title: "Production and finishing support", text: "Share the material, line speed and duties at each workstation. Collecting finished goods, sorting and stacking are different from operating a machine. Your supervisor needs to define the permitted work before a helper starts." },
    { title: "Fabrication and maintenance assistance", text: "Tell us whether you need material preparation, workshop housekeeping or assistance to a fitter. Welding, electrical work and independent maintenance need the right skills and authorisation; they should not be included under a general helper’s duties." },
    { title: "Stores and dispatch teams", text: "For bags, bundles, cartons or other finished goods, include the weights and handling method. Let us know the loading window and available equipment. Crane and forklift operation must be assigned separately to suitably trained, authorised operators." },
    { title: "Housekeeping across shifts", text: "Specify the areas to be cleaned and when production allows access. Work near moving equipment, at height or inside equipment requires separate safety arrangements, not a routine housekeeping instruction." },
  ],
  roles: ["Production and finishing helpers", "Sorting and stacking workers", "Fabrication assistants under supervision", "Stores and material-handling staff", "Loading and unloading teams", "Factory housekeeping staff", "Maintenance support helpers", "Shift supervisors, subject to availability"],
  roleNote: "Separate the helper requirement from skilled operator and technician work. Share the equipment, experience and any certification needed so we can check candidate suitability and availability.",
  siteHeading: "Send a shift-wise requirement",
  siteNotes: ["Exact factory address and reporting gate in Phase 4", "Headcount and duties for each shift", "Weekly-off pattern and expected contract duration", "Material weights, handling equipment and restricted areas", "Supervisor contact, induction and PPE requirements"],
  steps: [
    { title: "Share the roster and duties", text: "List the departments, shift hours and start date. Mention where an experienced worker is essential and where helpers will work under your supervisor." },
    { title: "Review coverage and quotation", text: "We check availability and discuss the worker categories, wage costs, applicable statutory costs and service charge. Agree how extra shifts and replacement requests will be handled." },
    { title: "Confirm the first reporting shift", text: "Set the gate, supervisor contact and induction arrangements before workers report. Keep a clear attendance and handover process for later shifts." },
  ],
  faqs: [
    { question: "Is Phase 4 manpower limited to paper or heavy engineering factories?", answer: "No. We welcome requirements from all factories in Vapi GIDC Phase 4. Send your department, duties, headcount and shift hours so we can discuss the actual work and suitable manpower." },
    { question: "Can you discuss manpower for day and night shifts?", answer: "Yes. Share the complete roster, weekly offs and headcount per shift. Availability, working hours and costs must be agreed before deployment; a rotating-shift request is not an automatic guarantee of round-the-clock coverage." },
    { question: "Can supplied helpers operate forklifts, cranes or boilers?", answer: "A general helper is not a substitute for a trained, authorised or certified operator. Specify the equipment and competence requirements separately. Your plant must assess suitability and authorise the assigned work under its safety procedures." },
    { question: "What if a worker is absent before a shift?", answer: "Contact us with the role, reporting time and duties so we can check replacement availability. Keep your supervisor informed and confirm any site-entry requirements. We do not promise a fixed replacement or arrival time." },
    { question: "How do I get a Phase 4 quotation?", answer: "Send the factory address, department-wise duties, headcount, shift roster and start date. Include material-handling or skill requirements. We will discuss availability and a quotation with the applicable cost breakdown." },
  ],
  related: [
    { to: "/services/manpower-supply-services", title: "Factory manpower supply", text: "Discuss department-wise production and support requirements." },
    { to: "/services/loading-unloading-material-handling", title: "Loading and material handling", text: "Plan workers around the material and dispatch window." },
    { to: "/services/fitter-labour", title: "Fitter labour", text: "Define the fitting work and experience needed for your site." },
  ],
  closing: "Send your Phase 4 factory address and shift-wise requirement. A short description of the work, along with the headcount and start date, helps us prepare a useful quotation.",
};

export default function VapiGidcPhase4() {
  return <LocationManpowerPage content={content} />;
}