import { ChevronDown } from 'lucide-react';
import { SectionHeading } from './section-heading';

const items = [
    [
        'What is FleetOps ERP?',
        'FleetOps ERP is a fleet and rider management platform for daily operations and back-office finance.',
    ],
    [
        'Who can use FleetOps ERP?',
        'It is designed for ride-hailing partners, motorcycle and scooter fleets, car fleet companies, and transportation operators.',
    ],
    [
        'Can multiple companies use the software?',
        'The product is designed to support separate company workspaces.',
    ],
    ['Can I manage multiple branches?', 'Multi-branch organization and reporting are planned.'],
    ['Can I calculate rider salaries?', 'Planned payroll tools will use company-approved salary policies.'],
    [
        'Can I manage motorcycles and cars?',
        'The fleet modules are designed for motorcycles, scooters, electric vehicles, and cars.',
    ],
    ['Can I export daily collection reports?', 'Daily collection exports are planned.'],
    [
        'Does FleetOps ERP replace Yango?',
        'Yango handles ride-hailing. FleetOps ERP is independently developed for fleet administration.',
    ],
    ['Is company data isolated?', 'Company-scoped access is part of the planned multi-tenant architecture.'],
    [
        'How do I register my company?',
        'Use Register Company to check onboarding availability. You can also reach out through the Contact section when sales details are published.',
    ],
];

export function Faq() {
    return (
        <section id="faq" className="border-y border-slate-200 bg-white">
            <div className="fleet-wrap grid items-start gap-4 py-16 lg:grid-cols-[1fr_1.45fr]">
                <SectionHeading label="FAQ" title="Frequently asked questions" />
                <div className="grid gap-2">
                    {items.map(([question, answer]) => (
                        <details key={question} name="fleet-faq" className="fleet-card group">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl p-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                                {question}
                                <ChevronDown
                                    size={17}
                                    className="shrink-0 text-blue-700 group-open:rotate-180"
                                    aria-hidden="true"
                                />
                            </summary>
                            <p className="px-4 pb-4 text-sm leading-relaxed text-slate-600">{answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
