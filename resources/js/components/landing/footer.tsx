import { Brand } from './header';
import { SectionHeading } from './section-heading';

const groups = [
    {
        title: 'Product',
        links: [
            ['Features', '/#features'],
            ['Solutions', '/#solutions'],
            ['Pricing', '/#pricing'],
            ['How It Works', '/#how-it-works'],
        ],
    },
    {
        title: 'Resources',
        links: [
            ['Documentation', ''],
            ['Help Center', ''],
            ['FAQ', '/#faq'],
            ['Contact', '/#contact'],
        ],
    },
    {
        title: 'Legal',
        links: [
            ['Privacy Policy', ''],
            ['Terms of Service', ''],
            ['Data Protection', ''],
        ],
    },
    {
        title: 'Account',
        links: [
            ['Login', '/login'],
            ['Register Company', '/register'],
        ],
    },
];

export function Contact({ email }: { email: string | null }) {
    return (
        <section id="contact" className="fleet-wrap py-16">
            <SectionHeading
                label="Contact"
                title="Talk to FleetOps"
                description="Ask about plans, branch requirements, and rollout for your fleet."
            />
            {email ? (
                <a className="fleet-secondary" href={`mailto:${email}`}>
                    {email}
                </a>
            ) : (
                <p className="text-sm text-slate-600">
                    Sales contact details will be published here when available.
                </p>
            )}
        </section>
    );
}

export function Footer({ year }: { year: number }) {
    return (
        <footer className="border-t border-slate-200 bg-white">
            <div className="fleet-wrap py-10">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
                    <div className="col-span-2 md:col-span-1">
                        <Brand />
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            Fleet operations software for Nepal.
                        </p>
                    </div>
                    {groups.map(({ title, links }) => (
                        <div key={title}>
                            <h2 className="mb-3 text-sm font-semibold">{title}</h2>
                            <ul className="space-y-2 text-sm text-slate-600">
                                {links.map(([label, url]) => (
                                    <li key={label}>
                                        {url ? (
                                            <a className="hover:text-blue-700" href={url}>
                                                {label}
                                            </a>
                                        ) : (
                                            <span>
                                                {label}{' '}
                                                <small className="block text-slate-600">Coming soon</small>
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-9 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-600">
                    <span>© {year} FleetOps ERP.</span>
                    <span>Independent software for fleet operators.</span>
                </div>
            </div>
        </footer>
    );
}
