type Work = {
  id: string;
  name: string;
  category: string;
  summary: string;
  imageAlt: string;
  screenshot?: true;
  href?: string;
};

export const WORKS: Work[] = [
  { id: "divine-wheel", name: "Divine Wheel of Fortune", category: "E-commerce", summary: "A platform for exploring spiritual services and shopping for products.", imageAlt: "Divine Wheel of Fortune homepage with a purple hero and Explore services button", screenshot: true, href: "https://www.divinewheeloffortune.com/" },
  { id: "hrdkpen", name: "HRDKPen Code IDE", category: "Developer tools", summary: "A browser IDE with a Monaco editor, Node.js terminal, project templates and a live preview.", imageAlt: "HRDKPen workspace launcher with React, Node.js and Express templates", screenshot: true, href: "https://hrdkpen-code.vercel.app/" },
  { id: "ratna-kanchan", name: "Ratna Kanchan", category: "Jewelry", summary: "A jewelry web project designed to put imagery and collections first.", imageAlt: "Portfolio illustration of a premium jewelry storefront" },
  { id: "delta-traders", name: "Delta Traders", category: "Business website", summary: "A business web project from the portfolio.", imageAlt: "Portfolio illustration of a dark business website with orange accents" },
  { id: "birla-tours", name: "Birla Tours & Travels", category: "Travel & Tourism", summary: "A modern travel and tour booking website for exploring packages and planning trips.", imageAlt: "Birla Tours & Travels live website preview", screenshot: true, href: "https://birlatoursandtravels.vercel.app/" },
  { id: "olive-health", name: "Olive Health Care Clinic", category: "Healthcare", summary: "A website for a Pune clinic, with clear service information and a direct appointment path.", imageAlt: "Green Olive Health Care Clinic homepage with an appointment button", screenshot: true, href: "https://www.olivehealthcareclinic.com/" },
  { id: "vertex-crm", name: "Vertex CRM", category: "Internal tools", summary: "A workspace for task assignments, team messaging and day-to-day activity tracking.", imageAlt: "Portfolio illustration of a dark enterprise CRM interface" },
  { id: "vertex-platform", name: "Vertexiae Platform", category: "Digital platform", summary: "A corporate web project for Vertex Innovations, with content for services and events.", imageAlt: "Portfolio illustration of a dark digital platform dashboard" },
  { id: "earnetix-hub", name: "Earnetix Hub", category: "Productivity", summary: "A team workspace designed around task boards and collaborative workflows.", imageAlt: "Portfolio illustration of a Kanban board on a desktop monitor" },
  { id: "earnetix-updates", name: "Earnetix Updates", category: "Publishing", summary: "A blog and updates experience designed around article discovery and reading.", imageAlt: "Portfolio illustration of a dark technology blog on a laptop" },
  { id: "garry", name: "Garry Digital 360", category: "Agency website", summary: "Our agency site, showcasing web development, visual media and interactive 360° tours.", imageAlt: "Garry Digital 360 homepage with a pastel background and tilted image panels", screenshot: true, href: "/" },
];
