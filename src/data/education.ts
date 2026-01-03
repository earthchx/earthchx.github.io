export interface Education {
  institution: string;
  degree: string;
  period: string;
  description: string;
  icon: string;
  color: string;
}

export const education: Education[] = [
  {
    institution: "Thammasat University",
    degree: "Bachelor of Science in Computer Science",
    period: "2021 - Present",
    description: "Focused on software engineering, data structures, and algorithms.",
    icon: "lucide:graduation-cap",
    color: "blue"
  }
];
