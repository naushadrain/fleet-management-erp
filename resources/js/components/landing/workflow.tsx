import { SectionHeading } from './section-heading';

const steps = [
    'Register your company.',
    'Configure company information, branches, and business policies.',
    'Add riders, drivers, and vehicles.',
    'Manage daily operations and view financial performance.',
];

export function Workflow() {
    return (
        <section id="how-it-works" className="fleet-wrap py-16">
            <SectionHeading label="How it works" title="Get your fleet workspace in order" />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => (
                    <li key={step} className="fleet-card p-5">
                        <span className="mb-4 grid size-9 place-items-center rounded-full bg-blue-100 font-semibold text-blue-800">
                            {index + 1}
                        </span>
                        <p className="text-sm leading-relaxed font-semibold">{step}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
