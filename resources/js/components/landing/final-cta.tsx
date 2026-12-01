import { ArrowRight } from 'lucide-react';

export function FinalCta() {
    return (
        <section className="fleet-wrap pt-16">
            <div className="rounded-2xl bg-slate-900 px-6 py-10 text-white sm:px-10">
                <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
                    Ready to Digitize Your Fleet Business?
                </h2>
                <div className="mt-6 flex flex-wrap gap-3">
                    <a href="/register" className="fleet-button">
                        Register Your Company <ArrowRight size={16} aria-hidden="true" />
                    </a>
                    <a href="#contact" className="fleet-secondary">
                        Contact Sales
                    </a>
                </div>
            </div>
        </section>
    );
}
