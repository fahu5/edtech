import type { ReactNode } from "react";
import { MarketingShell } from "@/components/MarketingShell";
import { cn } from "@/lib/utils";
import { useTranslate } from "@/lib/i18n";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  subtitle?: string;
  image?: string;
  highlight?: boolean;
};

const teamMembers: TeamMember[] = [
  {
    id: "lead",
    name: "Mst. Fahmida Akter",
    role: "TEAM LEADER",
    subtitle: "AI & ANALYTICS LEAD",
    image: "/team/fahmida1.jpg",
    highlight: true,
  },
  {
    id: "muntakim",
    name: "Muntakim Ahmed",
    role: "FULL STACK DEVELOPER AI ENGINEER",
    image: "/team/Muntakim.jpg",
  },
  {
    id: "monzurul",
    name: "Md. Monzurul Parvez",
    role: "VIDEO EDITOR",
    image: "/team/Monjurul.jpeg",
  },
  {
    id: "nur-komol",
    name: "Nur Komol Siddika",
    role: "UI UX DESIGNER",
    image: "/team/Nurkomol1.jpg",
  },
  {
    id: "mehedi",
    name: "Md. Mehedi Hasan Chowdhury",
    role: "PRODUCT & CURRICULUM LEAD",
    image: "/team/Mahi.JPG",
  },
  {
    id: "sohel",
    name: "Md. Sohel Parvez",
    role: "PROMPT ENGINEER",
    image: "/team/sohel.jpg",
  },
];

const TeamHeader = () => (
  <div className="py-4 text-center">
    <h1 className="text-4xl font-bold tracking-tight bg-[linear-gradient(180deg,#000000,#3B94DE)] bg-clip-text text-transparent sm:text-5xl">
      Meet Our Team Member
    </h1>
  </div>
);

function Section({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>{children}</section>;
}

function TeamGrid() {
  const lead = teamMembers.find((m) => m.highlight);
  const others = teamMembers.filter((m) => !m.highlight);

  const Card = ({ member, size = "member" }: { member: TeamMember; size?: "lead" | "member" }) => {
    const isLead = size === "lead";
    // Lead is portrait, others are square to match the "fixed size" request and typical grid look
    const imageWrapper = isLead ? "aspect-[3/4] w-48 sm:w-56 md:w-64" : "aspect-square w-full";

    return (
      <div className="flex flex-col items-center group">
        <div className={cn("overflow-hidden bg-slate-200 shadow-md transition-transform duration-300 hover:scale-[1.02]", isLead ? "rounded-xl" : "rounded-lg", imageWrapper)}>
          {member.image ? (
            <img src={member.image} alt={member.name} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <div className="flex h-full items-center justify-center text-4xl font-semibold text-slate-400">
              {member.name.slice(0, 1)}
            </div>
          )}
        </div>
        <div className="mt-4 text-center">
          <div className="font-bold text-slate-900 text-lg">{member.name}</div>
          <div className="mt-1 text-sm font-semibold text-slate-700 uppercase tracking-wide">
            {member.role}
          </div>
          {member.subtitle && <div className="text-xs text-slate-600 mt-0.5">{member.subtitle}</div>}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-[linear-gradient(180deg,#FFFFFF_0%,#B1DBFE_100%)]">
      <Section className="relative pb-10 pt-2 sm:pt-4 lg:pt-6">
        <TeamHeader />

        {lead && (
          <div className="mb-6 flex justify-center">
            <Card member={lead} size="lead" />
          </div>
        )}

        <div className="mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((member) => (
              <Card key={member.id} member={member} />
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}

export default function TeamPage() {
  const t = useTranslate();

  return (
    <MarketingShell>
      <main className="bg-white">
        <TeamGrid />
      </main>
    </MarketingShell>
  );
}
