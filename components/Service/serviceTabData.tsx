import { plans } from "@/components/Pricing";

// Prices come from the homepage pricing plans so both pages always match.
// To change a price, edit the plans list in components/Pricing/index.tsx.
const plan = (name: string) => {
  const found = plans.find((p) => p.name === name);
  if (!found) {
    throw new Error(`Unknown pricing plan: ${name}`);
  }
  return {
    id: name.toLowerCase().replace(/\s+/g, "-"),
    title: found.name,
    description: found.description,
    price: `Starting at $${found.price}`,
  };
};

const serviceTabData = [
  {
    id: "personal",
    title: "Personal Tax Preparation",
    items: [plan("Tax Filing")],
  },
  {
    id: "planning",
    title: "Tax Planning & Consultation",
    items: [plan("Tax Planning"), plan("Tax Consultation")],
  },
  {
    id: "business",
    title: "Business Tax Services",
    items: [plan("Corporate Tax")],
  },
];

export default serviceTabData;
