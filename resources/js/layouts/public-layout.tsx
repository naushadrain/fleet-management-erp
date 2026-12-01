import type { ReactNode } from 'react';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';

export function PublicLayout({ children, year }: { children: ReactNode; year: number }) {
    return (
        <div className="fleet-site">
            <a
                href="#content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3"
            >
                Skip to content
            </a>
            <Header />
            <main id="content">{children}</main>
            <Footer year={year} />
        </div>
    );
}
