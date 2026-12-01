import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dashboard } from './dashboard';

export function Hero() {
    return (
        <section id="home" className="fleet-hero border-b border-blue-100">
            <div className="fleet-wrap grid items-center gap-9 py-12 sm:py-18 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:py-22">
                <div>
                    <p className="fleet-label inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5">
                        <MapPin size={14} aria-hidden="true" /> Fleet management for Nepal
                    </p>
                    <h1 className="mt-5 max-w-xl text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.07] font-bold tracking-[-0.055em]">
                        Manage Your Entire Fleet.{' '}
                        <span className="text-blue-700">Grow Your Business Smarter.</span>
                    </h1>
                    <p className="mt-5 max-w-lg leading-relaxed text-slate-700 sm:text-lg">
                        The all-in-one fleet and rider management ERP designed to simplify daily collections,
                        vehicle operations, payroll, inventory, and financial reporting for modern fleet
                        companies.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Button asChild>
                            <a href="/register" className="fleet-button">
                                Register Your Company <ArrowRight size={16} aria-hidden="true" />
                            </a>
                        </Button>
                        <Button asChild variant="outline">
                            <a href="#features" className="fleet-secondary">
                                Explore Features
                            </a>
                        </Button>
                    </div>
                </div>
                <Dashboard compact />
            </div>
        </section>
    );
}
