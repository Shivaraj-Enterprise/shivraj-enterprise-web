import LocationManpowerPage, { type LocationManpowerContent } from "@/components/locations/LocationManpowerPage";

const content: LocationManpowerContent = {
  area: "Chanod, Vapi",
  shortLabel: "Chanod",
  slug: "chanod-vapi",
  description: "Manpower supply for factories on the Chanod side of Vapi. Discuss production helpers, assembly, stores, housekeeping and shift requirements with Shivraj Enterprise.",
  introduction: "If your factory is on the Chanod side of Vapi, send us the address and the work you need covered. We take requirements from all industries—not just packing units—and discuss the right team for your shift.",
  heading: "Give us the factory gate, not just the area name",
  paragraphs: [
    "A requirement near Chanod or Chanod Colony is easier to plan when we have the factory name, address and reporting gate. Add a nearby landmark if the entrance is difficult to find. The location tells us where workers should report; the job brief tells us who you need.",
    "You may need two people for assembly, a team for dispatch or extra hands on a production shift. Shivraj Enterprise discusses these requirements with factories on the Chanod side of Vapi, across industries. Tell us what is short today and whether the same work will continue next week.",
  ],
  tasks: [
    { title: "Assembly and production helpers", text: "Describe the station and the instructions workers will follow. Component sorting, simple assembly and finished-piece collection need a clear task brief. Machine operation or specialist work should be discussed as a separate role." },
    { title: "Packing, counting and labelling", text: "Share the product, carton size and checking process. If orders vary through the week, include the busy days and shift target. Packing support is available to discuss for any factory department, not only packaging companies." },
    { title: "Stores and loading work", text: "Tell us when materials arrive, what they weigh and which handling equipment is available. A stores helper and a loading team may have different duties, so break down the requirement rather than combine everything under one headcount." },
    { title: "Housekeeping and other factory support", text: "List the work areas, cleaning method and shift timing. General housekeeping, production assistance and other support requirements are welcome. Any exposure, restricted area or special skill needs should be stated before deployment." },
  ],
  roles: ["Production helpers", "Assembly and sorting workers", "Packing and labelling staff", "Stores assistants", "Loading and unloading teams", "Industrial housekeeping staff", "Material-handling helpers", "Supervisors, subject to availability"],
  roleNote: "These are starting points for your enquiry. If your factory needs a skilled operator or a worker with specific experience, name the machine or task and explain what the person must be able to do.",
  siteHeading: "Details that help us plan reporting",
  siteNotes: ["Factory name, full Chanod-side address and gate landmark", "Duties and headcount by department", "Shift hours, start date and duration", "Supervisor contact and site-entry instructions", "Required experience, PPE and any lifting work"],
  steps: [
    { title: "Explain the gap in your team", text: "Tell us which jobs need cover and for how long. A temporary dispatch requirement and a regular production shift need different arrangements." },
    { title: "Check manpower and costs", text: "We discuss availability, worker categories and a site-specific quotation. Ask for the wage, applicable statutory costs and service-charge breakdown before confirming." },
    { title: "Agree where and when to report", text: "Confirm the gate, reporting time and supervisor contact. Your factory completes its induction and task briefing before workers begin the assigned work." },
  ],
  faqs: [
    { question: "Do you take manpower requirements from all factories on the Chanod side?", answer: "Yes. Requirements are welcome from all industries around Chanod and Chanod Colony, not only packaging companies. Share the exact factory address and duties so we can discuss suitability and availability." },
    { question: "What address details should I send for a Chanod enquiry?", answer: "Send the factory name, full address, reporting gate and a nearby landmark if useful. Add the supervisor’s contact and site-entry instructions before deployment. Do not rely on the area name alone to identify the factory." },
    { question: "Can I request a small team or temporary workers?", answer: "Yes. Tell us the headcount, duties, shift timing and expected duration. We can discuss a small-team or temporary requirement, with availability and terms confirmed in the quotation." },
    { question: "Can workers arrive immediately at my Chanod factory?", answer: "Contact us with the exact address and urgent requirement. We need to check suitable workers, availability and your site-entry arrangements before confirming a reporting time. Proximity does not guarantee immediate arrival." },
    { question: "Can you supply experienced operators as well as helpers?", answer: "We can discuss both requirements, but they should be specified separately. For an operator, share the machine, duties, experience and any certification needed. Candidate suitability and availability must be checked before assignment." },
  ],
  related: [
    { to: "/services/manpower-supply-services", title: "Factory manpower supply", text: "Discuss the work and team your department needs." },
    { to: "/services/semi-skilled-labour", title: "Semi-skilled labour", text: "Explain the task-specific experience required at your factory." },
    { to: "/services/industrial-housekeeping-services", title: "Industrial housekeeping", text: "Set out the cleaning areas and site conditions." },
  ],
  closing: "Tell us where your factory is on the Chanod side, which jobs need support and when the shift starts. We’ll check availability and discuss the manpower and quotation with you.",
};

export default function ChanodVapi() {
  return <LocationManpowerPage content={content} />;
}