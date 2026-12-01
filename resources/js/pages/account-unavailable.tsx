import { Head } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/public-layout';

export default function AccountUnavailable({ title, year }: { title: string; year: number }) {
    return (
        <PublicLayout year={year}>
            <Head title={title}>
                <meta name="robots" content="noindex" />
            </Head>
            <section className="fleet-wrap py-24">
                <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
                <p className="my-5 text-slate-600">This account service is coming soon.</p>
                <a className="fleet-button" href="/#contact">
                    Contact Sales
                </a>
            </section>
        </PublicLayout>
    );
}
