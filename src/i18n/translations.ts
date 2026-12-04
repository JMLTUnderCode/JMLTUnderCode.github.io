export type Lang = 'es' | 'en';

export type Translations = {
    metaDescription: string;
    title: string;
    bio: string;
    downloadCv: string;
    saveContact: string;
    linksNavAria: string;
    portfolioTitle: string;
    portfolioSubtitle: string;
    emailSubtitle: string;
    githubSubtitle: string;
    linkedinSubtitle: string;
    whatsappSubtitle: string;
    telegramSubtitle: string;
    emailTitle: string;
    whatsappMessage: string;
    footer: string;
    langToggleLabel: string;
    langToggleText: string;
    themeToggleLabel: string;
};

export const translations: Record<Lang, Translations> = {
    es: {
        metaDescription:
            'Tarjeta de contacto digital, CV y Portfolio de Junior Miguel Lara Torres - Software Developer.',
        title: 'Desarrollador de Software | Automatizaciones',
        bio: 'Desarrollo software y automatizaciones para convertir procesos repetitivos en soluciones eficientes y escalables.',
        downloadCv: 'Descargar CV (PDF)',
        saveContact: 'Guardar Contacto',
        linksNavAria: 'Enlaces principales',
        portfolioTitle: 'Portafolio',
        portfolioSubtitle: 'Ver mis proyectos',
        emailSubtitle: 'Envíame un correo',
        githubSubtitle: 'Explora mis repositorios',
        linkedinSubtitle: 'Conecta conmigo',
        whatsappSubtitle: 'Escríbeme un mensaje directo',
        telegramSubtitle: 'Escríbeme por Telegram',
        emailTitle: 'Correo Electrónico',
        whatsappMessage: 'Hola Junior, vi tu tarjeta de presentación y me gustaría conectar.',
        footer: '© 2026 Junior Miguel Lara Torres · Venezuela',
        langToggleLabel: 'Cambiar a Inglés',
        langToggleText: 'EN',
        themeToggleLabel: 'Cambiar tema claro/oscuro',
    },
    en: {
        metaDescription:
            'Digital business card, CV, and Portfolio of Junior Miguel Lara Torres - Software Developer.',
        title: 'Software Developer | Automations',
        bio: 'I build software and automations that turn repetitive processes into efficient, scalable solutions.',
        downloadCv: 'Download CV (PDF)',
        saveContact: 'Save Contact',
        linksNavAria: 'Main links',
        portfolioTitle: 'Portfolio',
        portfolioSubtitle: 'View my projects',
        emailSubtitle: 'Send me an email',
        githubSubtitle: 'Browse my repositories',
        linkedinSubtitle: "Let's connect",
        whatsappSubtitle: 'Send me a direct message',
        telegramSubtitle: 'Message me on Telegram',
        emailTitle: 'Email',
        whatsappMessage: 'Hi Junior, I saw your digital card and would like to connect.',
        footer: '© 2026 Junior Miguel Lara Torres · Venezuela',
        langToggleLabel: 'Switch to Spanish',
        langToggleText: 'ES',
        themeToggleLabel: 'Toggle light/dark theme',
    },
};
