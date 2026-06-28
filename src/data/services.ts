export interface Service {
  id: string;
  number: string;
  title: string;
  blurb: string;
  details: string;
  tag?: string;
}

export const services: Service[] = [
  {
    id: "sales",
    number: "01",
    title: "Sales",
    blurb: "Full-service residential sales across London and the Home Counties.",
    details:
      "From accurate market appraisal to completion, our sales team negotiates with discretion and pace. Professional photography, floorplans, premium portal exposure and a dedicated agent at every step.",
  },
  {
    id: "lettings",
    number: "02",
    title: "Lettings",
    blurb: "Tenant find or fully managed lettings with rigorous referencing.",
    details:
      "We let homes in days, not weeks. Right-to-rent checks, deposit protection, gas and EICR safety certification and a tenant portal for rapid issue resolution.",
  },
  {
    id: "short-term",
    number: "03",
    title: "Short Term & Airbnb",
    blurb: "Hotel-grade hosting for nightly and weekly stays.",
    details:
      "Dynamic pricing, multi-platform listing across Airbnb, Booking.com and direct channels, professional cleans between guests and 24-hour guest support.",
  },
  {
    id: "management",
    number: "04",
    title: "Property Management",
    blurb: "Hands-off ownership with full compliance and accounting.",
    details:
      "Quarterly inspections, contractor network, rent collection, statements and end-of-year reporting. We protect your asset so you don't have to.",
  },
  {
    id: "cyprus",
    number: "05",
    title: "Cyprus Investment",
    blurb: "Residency, golf, sun — Cyprus property structured for UK investors.",
    details:
      "Direct access to The Minthis Residence and curated coastal projects. We coordinate viewings, legal counsel, tax structuring and the Cyprus residency pathway.",
  },
  {
    id: "chauffeurs",
    number: "06",
    title: "GoodtoGo Chauffeurs",
    blurb: "Executive chauffeur service for clients and viewings.",
    details:
      "Airport transfers, property viewings and corporate travel in a chauffeured executive vehicle. Use code G2G20 for 20% off your first booking.",
    tag: "20% off with G2G20",
  },
];
