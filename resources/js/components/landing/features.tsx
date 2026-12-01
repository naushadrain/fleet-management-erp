import {
    Bike,
    Building2,
    CalendarCheck,
    ChartNoAxesCombined,
    ClipboardList,
    FileSpreadsheet,
    Landmark,
    Package,
    Receipt,
    Scale,
    Settings,
    ShieldCheck,
    UsersRound,
    Wallet,
    Wrench,
    CircleDollarSign,
} from 'lucide-react';
import { SectionHeading } from './section-heading';

const features = [
    {
        icon: UsersRound,
        name: 'Rider and Driver Management',
        detail: 'Organize profiles, assignments, and agreements.',
    },
    {
        icon: Bike,
        name: 'Vehicle and Fleet Management',
        detail: 'Track vehicle records, handovers, and availability.',
    },
    {
        icon: ClipboardList,
        name: 'Daily Rider Collection',
        detail: 'Capture reported earnings and rider submissions.',
    },
    {
        icon: Wallet,
        name: 'Cash Reconciliation',
        detail: 'Review actual receipts and investigate discrepancies.',
    },
    {
        icon: CalendarCheck,
        name: 'Attendance and Leave',
        detail: 'Keep attendance and leave history in one place.',
    },
    { icon: Settings, name: 'Salary Policy Management', detail: 'Define and version approved pay policies.' },
    { icon: CircleDollarSign, name: 'Automated Payroll', detail: 'Prepare payroll using approved rules.' },
    {
        icon: Receipt,
        name: 'Expense Management',
        detail: 'Record operating expenses with supporting details.',
    },
    {
        icon: Scale,
        name: 'Tax and Commission Management',
        detail: 'Track tax and commissions by approved policy.',
    },
    { icon: Wrench, name: 'Vehicle Maintenance', detail: 'Review servicing and upcoming maintenance.' },
    { icon: Package, name: 'Inventory Management', detail: 'Track spare parts and stock movement.' },
    { icon: Landmark, name: 'Accounting', detail: 'Keep financial entries traceable to their records.' },
    {
        icon: FileSpreadsheet,
        name: 'Financial Reporting',
        detail: 'Review collections, costs, and financial results.',
    },
    {
        icon: ChartNoAxesCombined,
        name: 'Business Analytics',
        detail: 'Compare rider and vehicle performance.',
    },
    {
        icon: Building2,
        name: 'Multi-Branch Management',
        detail: 'Organize fleets and staff across branches.',
    },
    {
        icon: ShieldCheck,
        name: 'Role-Based Access Control',
        detail: 'Give teams access appropriate to their work.',
    },
];

export function Features() {
    return (
        <section id="features" className="border-y border-slate-200 bg-white">
            <div className="fleet-wrap py-16 sm:py-22">
                <SectionHeading
                    label="Core features"
                    title="One workspace for fleet operations"
                    description="Explore the planned FleetOps modules for operations, finance, and oversight."
                />
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map(({ icon: Icon, name, detail }) => (
                        <li key={name} className="fleet-card p-5">
                            <Icon className="mb-4 text-blue-700" size={22} aria-hidden="true" />
                            <h3 className="text-sm font-semibold">{name}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">{detail}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
