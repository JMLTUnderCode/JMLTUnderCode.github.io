// Datos de contacto de la carta de presentación.

export type ContactLinks = {
    telegram: string;
    whatsapp: string;
    email: string;
    linkedin: string;
    portfolio: string;
    github: string;
};

export const profile = {
    name: 'Junior Miguel Lara Torres',
    displayName: 'Junior M. Lara T.',
    title: 'Software Developer | Automations',
    photo: '/profile.jpg',
} as const;

export const contact: ContactLinks = {
    telegram:
        'https://t.me/JuniorLaraUnderCode?text=Hola%20Junior%2C%20vi%20tu%20tarjeta%20de%20presentaci%C3%B3n%2C%20quiero%20contactar%20contigo.',
    whatsapp:
        'https://wa.me/584120247180?text=Hola%20Junior%2C%20vi%20tu%20tarjeta%20de%20presentaci%C3%B3n%2C%20quiero%20contactar%20contigo.',
    email: 'mailto:juniormiguel08062@gmail.com',
    linkedin: 'https://www.linkedin.com/in/jmltundercode',
    portfolio: 'https://jmltundercode.github.io/portfolio/',
    github: 'https://github.com/JMLTUnderCode',
};

export const cv = {
    en: '/cv/CV-Junior-Lara-EN.pdf',
    es: '/cv/CV-Junior-Lara-ES.pdf',
} as const;
