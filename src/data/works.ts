type Work = {
  id: string;
  name: string;
  category: string;
  summary: string;
  imageAlt: string;
  image?: string;
  screenshot?: true;
  href?: string;
};

export const WORKS: Work[] = [
  { id: "divine-wheel", name: "Divine Wheel of Fortune", category: "E-commerce", summary: "A platform for exploring spiritual services and shopping for products.", imageAlt: "Divine Wheel of Fortune homepage with a purple hero and Explore services button", screenshot: true, href: "https://www.divinewheeloffortune.com/" },
  { id: "hrdkpen", name: "HRDKPen Code IDE", category: "Developer tools", summary: "A browser IDE with a Monaco editor, Node.js terminal, project templates and a live preview.", imageAlt: "HRDKPen workspace launcher with React, Node.js and Express templates", screenshot: true, href: "https://hrdkpen-code.vercel.app/" },
  { id: "ratna-kanchan", name: "Ratna Kanchan", category: "Jewelry", summary: "A jewelry web project designed to put imagery and collections first.", imageAlt: "Ratna Kanchan jewelry storefront screenshot", screenshot: true, href: "https://ratnakanchan.com/" },
  { id: "delta-traders", name: "Delta Traders", category: "Business website", summary: "A business web project from the portfolio.", imageAlt: "Delta Traders business website screenshot", screenshot: true, href: "https://www.deltatraders.co.in/" },
  { id: "birla-tours", name: "Birla Tours & Travels", category: "Travel & Tourism", summary: "A modern travel and tour booking website for exploring packages and planning trips.", imageAlt: "Birla Tours & Travels website screenshot", image: "https://image.thum.io/get/width/1200/crop/750/https://birlatoursandtravels.vercel.app/", screenshot: true, href: "https://birlatoursandtravels.vercel.app/" },
  { id: "olive-health", name: "Olive Health Care Clinic", category: "Healthcare", summary: "A website for a Pune clinic, with clear service information and a direct appointment path.", imageAlt: "Green Olive Health Care Clinic homepage with an appointment button", screenshot: true, href: "https://www.olivehealthcareclinic.com/" },
  { id: "vertex-platform", name: "Vertexiae Platform", category: "Digital platform", summary: "A corporate web project for Vertex Innovations, with content for services and events.", imageAlt: "Vertexiae digital platform website screenshot", screenshot: true, href: "https://vertexiae.com" },
  { id: "earnetix", name: "Earnetix", category: "Digital platform", summary: "The official Earnetix platform built for modern workflows and growth.", imageAlt: "Earnetix website screenshot", image: "https://image.thum.io/get/width/1200/crop/750/https://earnetix.com", screenshot: true, href: "https://earnetix.com" },
  { id: "stepup-career", name: "StepUp Career Solution", category: "Career & Education", summary: "A career guidance and placement solutions website.", imageAlt: "StepUp Career Solution website screenshot", image: "https://image.thum.io/get/width/1200/crop/750/https://www.stepupcareersolution.com/", screenshot: true, href: "https://www.stepupcareersolution.com/" },
  { id: "garry", name: "Garry Digital 360", category: "Agency website", summary: "Our agency site, showcasing web development, visual media and interactive 360° tours.", imageAlt: "Garry Digital 360 homepage with a pastel background and tilted image panels", screenshot: true, href: "/" },
];
