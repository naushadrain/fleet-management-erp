import { Check, FileText } from 'lucide-react';
import { SectionHeading } from './section-heading';

const problems = [
    'Handwritten daily collection reports',
    'Manual salary calculations',
    'Missing rider submissions',
    'Untracked vehicle expenses',
    'Difficult cash reconciliation',
    'Inaccurate financial reporting',
    'Vehicle maintenance difficulties',
    'Limited business performance visibility',
];

export function Problems() {
    return (
        <section className="fleet-wrap grid items-start gap-7 py-16 lg:grid-cols-[1fr_1.25fr]">
            <SectionHeading
                label="From paper to one workspace"
                title="Still Managing Your Fleet on Paper?"
                description="FleetOps brings rider submissions, expense records, and vehicle information together so teams can review discrepancies, monitor maintenance, and close the day with a shared record."
            />
            <ul className="grid gap-2 sm:grid-cols-2">
                {problems.map((text) => (
                    <li key={text} className="fleet-card flex items-center gap-2.5 p-3 text-sm font-medium">
                        <FileText size={16} className="shrink-0 text-blue-700" aria-hidden="true" />
                        {text}
                    </li>
                ))}
            </ul>
            <p className="flex gap-2 text-sm font-medium text-slate-700 lg:col-span-2">
                <Check size={17} className="shrink-0 text-emerald-700" aria-hidden="true" /> Keep reported
                earnings and actual receipts visible as separate records.
            </p>
        </section>
    );
}
