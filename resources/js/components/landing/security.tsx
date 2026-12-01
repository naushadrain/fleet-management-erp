import { LockKeyhole } from 'lucide-react';
import { SectionHeading } from './section-heading';

const controls = [
    'Independent company workspaces',
    'Secure session authentication',
    'Role-based permissions',
    'Company-level data isolation',
    'Financial audit history',
    'Protected business records',
    'Secure document access',
];

export function Security() {
    return (
        <section className="fleet-wrap grid gap-4 py-16 lg:grid-cols-2">
            <SectionHeading
                label="Security & multi-tenancy"
                title="Company records stay with the company"
                description="FleetOps is being designed around separate company workspaces, authorized access to records, and traceable financial changes."
            />
            <ul className="grid gap-2 sm:grid-cols-2">
                {controls.map((control) => (
                    <li key={control} className="fleet-card flex items-center gap-2 p-3 text-sm font-medium">
                        <LockKeyhole size={16} className="shrink-0 text-blue-700" aria-hidden="true" />
                        {control}
                    </li>
                ))}
            </ul>
        </section>
    );
}
