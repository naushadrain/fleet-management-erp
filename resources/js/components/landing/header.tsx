import { Menu, X } from 'lucide-react';
import { useRef } from 'react';

const nav = [
    ['Home', 'home'],
    ['Features', 'features'],
    ['Solutions', 'solutions'],
    ['How It Works', 'how-it-works'],
    ['Pricing', 'pricing'],
    ['FAQ', 'faq'],
    ['Contact', 'contact'],
];

export function Brand() {
    return (
        <a
            href="/#home"
            className="inline-flex items-center gap-2.5 whitespace-nowrap font-bold tracking-tight"
        >
            <img src="/fleetops.svg" width="34" height="34" alt="" /> FleetOps{' '}
            <span className="-ml-1 text-blue-600">ERP</span>
        </a>
    );
}

export function Header() {
    const drawer = useRef<HTMLDialogElement>(null);
    return (
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
            <div className="fleet-wrap flex h-16 items-center justify-between gap-4">
                <Brand />
                <nav
                    aria-label="Main navigation"
                    className="hidden items-center gap-5 text-[13px] font-medium text-slate-600 lg:flex"
                >
                    {nav.map(([label, id]) => (
                        <a key={id} className="hover:text-blue-700" href={`/#${id}`}>
                            {label}
                        </a>
                    ))}
                </nav>
                <div className="hidden items-center gap-4 text-sm font-semibold lg:flex">
                    <a href="/login" className="hover:text-blue-700">
                        Login
                    </a>
                    <a className="fleet-button" href="/register">
                        Register Company
                    </a>
                </div>
                <button
                    className="fleet-secondary lg:hidden"
                    type="button"
                    aria-label="Open navigation"
                    onClick={() => drawer.current?.showModal()}
                >
                    <Menu size={20} />
                </button>
            </div>
            <dialog
                ref={drawer}
                className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-80 max-w-full bg-white p-5 text-slate-900 shadow-2xl backdrop:bg-slate-900/45"
            >
                <div className="mb-5 flex items-center justify-between">
                    <Brand />
                    <form method="dialog">
                        <button className="fleet-secondary" aria-label="Close navigation">
                            <X size={18} />
                        </button>
                    </form>
                </div>
                <nav aria-label="Mobile navigation" className="grid gap-1">
                    {nav.map(([label, id]) => (
                        <a
                            key={id}
                            className="rounded-lg px-3 py-2.5 hover:bg-slate-100"
                            href={`/#${id}`}
                            onClick={() => drawer.current?.close()}
                        >
                            {label}
                        </a>
                    ))}
                    <a className="fleet-secondary mt-2" href="/login">
                        Login
                    </a>
                    <a className="fleet-button" href="/register">
                        Register Company
                    </a>
                </nav>
            </dialog>
        </header>
    );
}
