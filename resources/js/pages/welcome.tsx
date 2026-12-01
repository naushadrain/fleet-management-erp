import { Head } from '@inertiajs/react';
import { Bike, ClipboardList, Globe2, Moon, Sun, UsersRound } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import type { AppPageProps } from '@/types';

const areas = [
    { key: 'fleet', icon: Bike },
    { key: 'riders', icon: UsersRound },
    { key: 'collections', icon: ClipboardList },
] as const;

type WelcomeProps = AppPageProps & {
    copy: {
        title: string;
        description: string;
        company: string;
        areas: string;
        theme: string;
        fleet: { title: string; description: string };
        riders: { title: string; description: string };
        collections: { title: string; description: string };
    };
};

export default function Welcome({ copy, locale, business }: WelcomeProps) {
    const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
    const nextLocale = locale === 'en' ? 'ne' : 'en';

    function toggleTheme() {
        const nextTheme = !dark;
        document.documentElement.classList.toggle('dark', nextTheme);
        setDark(nextTheme);
        try {
            localStorage.setItem('fleet-theme', nextTheme ? 'dark' : 'light');
        } catch {
            // The current page still updates when browser storage is unavailable.
        }
    }

    return (
        <>
            <Head title={copy.title}>
                <meta name="description" content={copy.description} />
            </Head>
            <header className="border-b border-border bg-card">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
                    <div className="flex items-center gap-3 text-sm font-semibold">
                        <span className="grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground">
                            <Bike aria-hidden="true" size={21} />
                        </span>
                        Moto Meter Nepal
                    </div>
                    <div className="flex gap-2">
                        <Button asChild variant="outline">
                            <a href={`/?lang=${nextLocale}`} lang={nextLocale} hrefLang={nextLocale}>
                                <Globe2 aria-hidden="true" size={16} />
                                {nextLocale === 'ne' ? 'नेपाली' : 'English'}
                            </a>
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            aria-label={copy.theme}
                            aria-pressed={dark}
                            onClick={toggleTheme}
                        >
                            {dark ? (
                                <Sun aria-hidden="true" size={18} />
                            ) : (
                                <Moon aria-hidden="true" size={18} />
                            )}
                        </Button>
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
                <section className="overflow-hidden rounded-2xl bg-slate-900 px-6 py-12 text-white sm:px-12 sm:py-16">
                    <p className="text-sm font-semibold text-blue-300">{copy.company}</p>
                    <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
                        {copy.title}
                    </h1>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                        {copy.description}
                    </p>
                </section>
                <section aria-labelledby="areas" className="mt-10">
                    <h2 id="areas" className="mb-4 text-lg font-semibold">
                        {copy.areas}
                    </h2>
                    <ul className="grid gap-4 md:grid-cols-3">
                        {areas.map(({ key, icon: Icon }) => (
                            <li key={key} className="rounded-lg border border-border bg-card p-5">
                                <div className="mb-4 grid size-10 place-items-center rounded-md bg-muted text-foreground">
                                    <Icon aria-hidden="true" size={19} />
                                </div>
                                <h3 className="font-semibold">{copy[key].title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {copy[key].description}
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
                <footer className="mt-10 flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-5 text-sm text-muted-foreground">
                    <span>{business.currency}</span>
                    <span>{business.timezone}</span>
                </footer>
            </main>
        </>
    );
}
