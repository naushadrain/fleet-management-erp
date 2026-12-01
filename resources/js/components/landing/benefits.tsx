import { CheckCircle2 } from 'lucide-react';
import { SectionHeading } from './section-heading';

const benefits = [
    'Reduce manual paperwork',
    'Improve financial accuracy',
    'Track every rider and vehicle',
    'Simplify salary calculation',
    'Monitor company expenses',
    'Improve cash accountability',
    'Understand vehicle profitability',
    'Make informed management decisions',
];

export function Benefits() {
    return (
        <section className="fleet-wrap py-16">
            <SectionHeading label="Business benefits" title="Make decisions with a clearer record" />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {benefits.map((text) => (
                    <li key={text} className="fleet-card flex items-center gap-2.5 p-4 text-sm font-medium">
                        <CheckCircle2 size={18} className="shrink-0 text-emerald-700" aria-hidden="true" />
                        {text}
                    </li>
                ))}
            </ul>
        </section>
    );
}
