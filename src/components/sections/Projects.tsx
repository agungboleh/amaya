import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/cards/ProjectCard";

export interface Project {
  id: string;
  initials: string;
  category: string;
  company: string;
  title: string;
  description: string;
  features: string[];
  href: string;
  logo?: string;
}

export const projects: Project[] = [
  {
    id: "mead-johnson",
    initials: "MJ",
    category: "FMCG / Global",
    company: "MEAD JOHNSON",
    title: "Enterprise Retail & CRM Ecosystem",
    description:
      "Architecting a centralized operational hub for a global brand, seamlessly integrating supply chain tracking, targeted CRM, and data-driven call center operations.",
    features: [
      "Smart Inventory Control",
      "Targeted CRM System",
      "Integrated Call Center Module",
    ],
    href: "/projects/mead-johnson",
    logo: "assets/projects/meadjohnson.webp",
  },
  {
    id: "santiyoga-group",
    initials: "SY",
    category: "Automotive / National",
    company: "SANTI YOGA",
    title: "End-to-End Dealership Ecosystem & AI Integration",
    description:
      "Architecting a robust digital infrastructure for a national distributor. We seamlessly unified their headquarters and 21 branches into a secure, high-performance communication platform.",
    features: [
      "Intelligent AI Assistant (LLM-powered)",
      "Enterprise Communication Network",
      "Integrated CRM & Branch Management",
    ],
    href: "/projects/santiyoga-group",
    logo: "assets/projects/santiyoga.webp",
  },
  {
    id: "korindo-group",
    initials: "KO",
    category: "Agribusiness / Enterprise",
    company: "KORINDO",
    title: "Enterprise Plantation Management System",
    description:
      "Digitizing end-to-end plantation operations. We engineered a highly resilient digital ecosystem bridging remote field data collection with centralized enterprise resource planning.",
    features: [
      "Seamless SAP Integration",
      "Resilient Offline-First Architecture",
      "Geolocation Workforce Management",
    ],
    href: "/projects/korindo-group",
    logo: "assets/projects/korindo.webp",
  },
  {
    id: "jti",
    initials: "JTI",
    category: "FMCG / Multinational",
    company: "JAPAN TOBACCO INTERNATIONAL",
    title: "Field Force Management & CRM",
    description:
      "Empowering field representatives with a robust Android application for real-time sales tracking, advanced CRM data collection, and strict geolocation auditing.",
    features: [
      "Advanced Fraud Prevention",
      "Resilient Offline-First Operations",
      "Real-Time Geolocation Tracking",
    ],
    href: "/projects/jti",
    logo: "assets/projects/jti.webp",
  },
  {
    id: "sinar-prapanca",
    initials: "SP",
    category: "Security / Corporate",
    company: "SINAR PRAPANCA",
    title: "Security Workforce Management",
    description:
      "Digitizing physical security operations. We engineered a comprehensive mobile platform for security outsourcing management, instant reporting, and seamless client communication.",
    features: [
      "Real-Time Patrol & Attendance",
      "Live Geolocation Monitoring",
      "Direct Client Transparency",
    ],
    href: "/projects/sinar-prapanca",
    logo: "assets/projects/sinarprapanca.webp",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-14 md:py-20 bg-[#f7f6f3] scroll-mt-20">
      <div className="max-w-container-max mx-auto px-margin-x-mobile md:px-margin-x-desktop">
        <SectionHeading
          label="Case Studies"
          title={
            <>
              Our <span className="text-brand-red">Projects</span>
            </>
          }
          description="A selection of enterprise-grade systems we've architected and deployed for global and national brands across Indonesia."
          align="right"
        />
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-5 md:gap-gutter mt-10 md:mt-20 items-stretch">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`
                            h-full md:col-span-2
                            ${index === 3 ? "lg:col-start-2" : ""}
                            ${index === 4 ? "md:col-start-2 lg:col-start-4" : ""}
                          `}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
