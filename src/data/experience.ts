export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  color: string; // For hover/accent colors (blue, purple, emerald)
  classes: {
    border: string;
    shadow: string;
    roleText: string;
    periodText: string;
    dot: string;
    dotShadow: string;
  }
}

export const experiences: Experience[] = [
  {
    company: "CSTU Tonkit Lab",
    role: "Internship DevOps Engineer",
    period: "Jun 2025 - Aug 2025",
    description: "Designed and developed a Network Operation Center (NOC) to monitor Edge Servers using a tech stack of Docker, Prometheus, Grafana, and Alertmanager. Created dashboards to visualize key system metrics (CPU, RAM, Disk, Network) and configured a real-time alerting system via Telegram for anomalies. Additionally, utilized Ansible to automate the deployment and configuration of monitoring agents across various servers.",
    color: "blue",
    classes: {
        border: "hover:border-blue-400/30",
        shadow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]",
        roleText: "text-blue-200",
        periodText: "text-blue-300",
        dot: "bg-blue-500",
        dotShadow: "shadow-[0_0_10px_rgba(59,130,246,0.8)]"
    }
  },
  {
    company: "ZettaMerge",
    role: "Part-Time Front-end Developer",
    period: "Feb 2025 - May 2025",
    description: "Responsible for the front-end development of the web platform's backoffice, primarily using React and TypeScript. Utilized TailwindCSS to build the user interface, Zustand for state management, i18n for multi-language support, and integrated back-end APIs for data fetching and management.",
    color: "purple",
    classes: {
        border: "hover:border-purple-400/30",
        shadow: "hover:shadow-[0_0_20px_rgba(168,85,247,0.1)]",
        roleText: "text-purple-300",
        periodText: "text-purple-300",
        dot: "bg-purple-500",
        dotShadow: "shadow-[0_0_10px_rgba(168,85,247,0.8)]"
    }
  },
  {
    company: "Protoss Technology",
    role: "Internship Software Developer",
    period: "Jun 2024 - Jul 2024",
    description: "Worked as a Full Stack Developer on internal applications, leveraging a tech stack of Go and Kotlin for back-end and React/Next.js for front-end. Delivered key features including an employee management system with data export, enhancements to an Applicant Tracking System (ATS), and a new approver configuration module.",
    color: "emerald",
    classes: {
        border: "hover:border-emerald-400/30",
        shadow: "hover:shadow-[0_0_20px_rgba(52,211,153,0.1)]",
        roleText: "text-emerald-300",
        periodText: "text-emerald-300",
        dot: "bg-emerald-500",
        dotShadow: "shadow-[0_0_10px_rgba(52,211,153,0.8)]"
    }
  }
];
