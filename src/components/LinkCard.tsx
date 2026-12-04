import type { ReactNode } from 'react';

interface LinkCardProps {
    href: string;
    icon: ReactNode;
    title: string;
    subtitle: string;
    arrow?: string;
    target?: '_blank' | '_self';
    rel?: string;
}

export function LinkCard({ href, icon, title, subtitle, arrow = '↗', target, rel }: LinkCardProps) {
    return (
        <a
            href={href}
            target={target}
            rel={rel}
            className="flex items-center gap-4 rounded-2xl border border-border-color bg-bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:border-accent-primary hover:shadow-hover"
        >
            <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-accent-cv text-white">
                {icon}
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-semibold">{title}</span>
                <span className="truncate text-xs text-text-secondary">{subtitle}</span>
            </div>
            <span className="text-base font-semibold text-text-secondary">{arrow}</span>
        </a>
    );
}
