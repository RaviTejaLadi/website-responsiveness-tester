import type { ReactNode } from "react";

interface HeroHeaderProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  gradient?: string; 
}

export default function HeroHeader({
  icon,
  title,
  subtitle,
  gradient = "from-blue-600 via-purple-600 to-pink-600",
}: HeroHeaderProps) {
  return (
    <div className="flex gap-10 items-start mb-10 md:mb-12">
      <div
        className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-tr ${gradient} rounded-2xl mb-6 shadow-2xl animate-pulse`}
      >
        {icon}
      </div>
      <div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-slate-900 via-blue-800 to-purple-900 bg-clip-text text-transparent tracking-tight mb-4">
          {title}
        </h1>
        <p className="text-slate-700 text-lg md:text-xl lg:text-2xl leading-relaxed font-medium">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
