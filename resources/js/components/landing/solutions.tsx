import { Bike, Building2, Car, Navigation, Zap } from 'lucide-react';
import { SectionHeading } from './section-heading';

const solutions = [
    {
        icon: Navigation,
        title: 'Ride-hailing fleet partners',
        detail: 'Organize rider submissions and receipts for fleets working with platforms such as Yango.',
    },
    {
        icon: Bike,
        title: 'Motorcycle fleet companies',
        detail: 'Track assignments, handovers, mileage, and service history.',
    },
    {
        icon: Zap,
        title: 'Electric scooter operators',
        detail: 'Coordinate scooter availability and maintenance.',
    },
    {
        icon: Car,
        title: 'Car rental and fleet companies',
        detail: 'Manage drivers, vehicle records, and operating expenses.',
    },
    {
        icon: Building2,
        title: 'Multi-branch transportation companies',
        detail: 'Review branch activity across a company workspace.',
    },
];

export function Solutions() {
    return (
        <section id="solutions" className="fleet-wrap py-16">
            <SectionHeading label="Solutions" title="Built around how your fleet operates" />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {solutions.map(({ icon: Icon, title, detail }) => (
                    <li key={title} className="fleet-card p-5">
                        <Icon size={22} className="mb-3 text-blue-700" aria-hidden="true" />
                        <h3 className="font-semibold">{title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{detail}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}
