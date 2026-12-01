export type Locale = 'en' | 'ne';

export interface AppPageProps {
    [key: string]: unknown;
    locale: Locale;
    business: {
        currency: 'NPR';
        timezone: 'Asia/Kathmandu';
    };
}
