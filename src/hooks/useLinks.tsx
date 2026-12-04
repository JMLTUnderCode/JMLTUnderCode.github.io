import { type ReactNode, useMemo } from 'react';

import {
    EmailIcon,
    GithubIcon,
    LinkedinIcon,
    PortfolioIcon,
    TelegramIcon,
    WhatsappIcon,
} from '../components/icons';
import { contact } from '../data/contact';

interface LinkItem {
    href: string;
    icon: ReactNode;
    title: string;
    subtitle: string;
    arrow?: string;
    target?: '_blank';
    rel?: string;
}

export function useLinks(t: {
    portfolioTitle: string;
    portfolioSubtitle: string;
    githubSubtitle: string;
    linkedinSubtitle: string;
    whatsappSubtitle: string;
    telegramSubtitle: string;
    emailTitle: string;
    emailSubtitle: string;
    whatsappMessage: string;
}) {
    const whatsappHref = `${contact.whatsapp}?text=${encodeURIComponent(t.whatsappMessage)}`;

    return useMemo<LinkItem[]>(
        () => [
            {
                href: contact.portfolio,
                icon: <PortfolioIcon />,
                title: t.portfolioTitle,
                subtitle: t.portfolioSubtitle,
                arrow: '↗',
            },
            {
                href: contact.github,
                icon: <GithubIcon />,
                title: 'GitHub',
                subtitle: t.githubSubtitle,
                target: '_blank',
                rel: 'noopener noreferrer',
            },
            {
                href: contact.linkedin,
                icon: <LinkedinIcon />,
                title: 'LinkedIn',
                subtitle: t.linkedinSubtitle,
                target: '_blank',
                rel: 'noopener noreferrer',
            },
            {
                href: whatsappHref,
                icon: <WhatsappIcon />,
                title: 'WhatsApp',
                subtitle: t.whatsappSubtitle,
                target: '_blank',
                rel: 'noopener noreferrer',
            },
            {
                href: contact.telegram,
                icon: <TelegramIcon />,
                title: 'Telegram',
                subtitle: t.telegramSubtitle,
                target: '_blank',
                rel: 'noopener noreferrer',
            },
            {
                href: contact.email,
                icon: <EmailIcon />,
                title: t.emailTitle,
                subtitle: t.emailSubtitle,
            },
        ],
        [t, whatsappHref]
    );
}
