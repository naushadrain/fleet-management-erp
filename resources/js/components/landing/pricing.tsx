import { Check } from 'lucide-react';
import { SectionHeading } from './section-heading';

export interface Plan {
    name: string;
    audience: string;
    features: string[];
    riders: number | null;
    vehicles: number | null;
    branches: number | null;
    support: string;
}

export function Pricing({ plans }: { plans: Plan[] }) {
    return (
        <section id="pricing" className="border-y border-slate-200 bg-white">
            <div className="fleet-wrap py-16 sm:py-22">
                <SectionHeading
                    label="Pricing"
                    title="Choose a plan for your fleet"
                    description="Contact sales for pricing and confirmed limits based on your fleet size and branch requirements."
                />
                <div className="grid gap-4 md:grid-cols-3">
                    {plans.map((plan) => (
                        <article
                            key={plan.name}
                            className={`fleet-card flex flex-col p-6 ${plan.name === 'Professional' ? 'ring-2 ring-blue-600' : ''}`}
                        >
                            <h3 className="text-xl font-bold">{plan.name}</h3>
                            <p className="mt-2 text-sm text-slate-600">{plan.audience}</p>
                            <ul className="my-5 space-y-2 text-sm">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex gap-2">
                                        <Check
                                            size={16}
                                            className="shrink-0 text-blue-700"
                                            aria-hidden="true"
                                        />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <dl className="mb-6 space-y-2 border-t border-slate-200 pt-4 text-sm">
                                {(
                                    [
                                        ['Rider limit', plan.riders],
                                        ['Vehicle limit', plan.vehicles],
                                        ['Branch limit', plan.branches],
                                        ['Support', plan.support],
                                    ] as const
                                ).map(([label, value]) => (
                                    <div key={label} className="flex justify-between gap-2">
                                        <dt className="text-slate-600">{label}</dt>
                                        <dd className="text-right font-medium">
                                            {value ?? 'Confirm with sales'}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                            <a
                                href="#contact"
                                className={`mt-auto ${plan.name === 'Professional' ? 'fleet-button' : 'fleet-secondary'}`}
                            >
                                Contact Sales
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
