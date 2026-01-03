export interface Project {
  title: string;
  description: string;
  icon: string;
  tags: {
    name: string;
    colorClass: string;
  }[];
  link: string;
  color: string; // For hover effects (blue, purple, emerald, rose)
  classes: {
    border: string;
    shadow: string;
    text: string;
  }
}

export const projects: Project[] = [
  {
    title: "Coming Soon",
    description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "lucide:shopping-bag",
    tags: [
      { name: "Next.js", colorClass: "bg-blue-500/10 text-blue-300 border-blue-500/20" },
      { name: "Stripe", colorClass: "bg-purple-500/10 text-purple-300 border-purple-500/20" },
      { name: "Tailwind", colorClass: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" },
    ],
    link: "#",
    color: "blue",
    classes: {
        border: "hover:border-blue-400/30",
        shadow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
        text: "group-hover:text-blue-300"
    }
  },
  {
    title: "Coming Soon",
    description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "lucide:clipboard-list",
    tags: [
      { name: "React", colorClass: "bg-blue-500/10 text-blue-300 border-blue-500/20" },
      { name: "Tailwind", colorClass: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" },
    ],
    link: "#",
    color: "purple",
    classes: {
        border: "hover:border-purple-400/30",
        shadow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
        text: "group-hover:text-purple-300"
    }
  },
  {
    title: "Coming Soon",
    description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "lucide:plane",
    tags: [
      { name: "Node.js", colorClass: "bg-green-500/10 text-green-300 border-green-500/20" },
      { name: "Express", colorClass: "bg-yellow-500/10 text-yellow-300 border-yellow-500/20" },
      { name: "PostgreSQL", colorClass: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20" },
    ],
    link: "#",
    color: "emerald",
    classes: {
        border: "hover:border-emerald-400/30",
        shadow: "hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]",
        text: "group-hover:text-emerald-300"
    }
  },
  {
    title: "Coming Soon",
    description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "lucide:file-text",
    tags: [
      { name: "Astro", colorClass: "bg-red-500/10 text-red-300 border-red-500/20" },
      { name: "TypeScript", colorClass: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20" },
      { name: "Tailwind", colorClass: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" },
    ],
    link: "#",
    color: "rose",
    classes: {
        border: "hover:border-rose-400/30",
        shadow: "hover:shadow-[0_0_30px_rgba(251,113,133,0.15)]",
        text: "group-hover:text-rose-300"
    }
  }
];
