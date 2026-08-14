import type { ReactNode } from 'react';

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
  gradient = 'from-zinc-900 via-zinc-700 to-zinc-500 dark:from-zinc-200 dark:via-zinc-400 dark:to-zinc-600',
}: HeroHeaderProps) {
  return (
    <div className="mb-6 flex flex-col items-start gap-3 sm:mb-8 sm:flex-row sm:gap-4">
      <div
        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-tr ${gradient} shadow-md ring-1 ring-white/20 transition-shadow duration-300 sm:h-11 sm:w-11`}
      >
        {icon}
      </div>
      <div>
        <h1 className="mb-2 bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">{subtitle}</p>
      </div>
    </div>
  );
}
