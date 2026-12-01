import {
    Activity,
    Bike,
    ChartNoAxesCombined,
    ClipboardList,
    LayoutDashboard,
    UsersRound,
    Wallet,
} from 'lucide-react';
import { SectionHeading } from './section-heading';

const metrics = [
    { label: 'Active riders', value: '128', icon: UsersRound },
    { label: 'Total vehicles', value: '156', icon: Bike },
    { label: 'Daily collections', value: 'रु 84,500', icon: Wallet },
    { label: 'Daily expenses', value: 'रु 26,300', icon: ClipboardList },
    { label: 'Operating surplus', value: 'रु 58,200', icon: ChartNoAxesCombined },
    { label: 'Pending settlements', value: '12', icon: Activity },
];
const daily = [
    { day: 'Mon', revenue: 43, expenses: 17 },
    { day: 'Tue', revenue: 56, expenses: 23 },
    { day: 'Wed', revenue: 52, expenses: 20 },
    { day: 'Thu', revenue: 72, expenses: 31 },
    { day: 'Fri', revenue: 66, expenses: 25 },
    { day: 'Sat', revenue: 83, expenses: 32 },
    { day: 'Sun', revenue: 90, expenses: 34 },
];
const riders = [
    ['R-104', 'Kathmandu', 'रु 1,860', 'Reconciled'],
    ['R-117', 'Lalitpur', 'रु 1,540', 'Pending'],
    ['R-126', 'Bhaktapur', 'रु 2,140', 'Reconciled'],
];

export function Dashboard({ compact = false }: { compact?: boolean }) {
    return (
        <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl shadow-blue-950/10">
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 text-xs sm:px-5">
                <span className="flex items-center gap-2 font-bold">
                    <LayoutDashboard size={15} className="text-blue-600" /> Fleet overview
                </span>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 font-medium text-blue-800">
                    Illustrative data
                </span>
            </figcaption>
            <div className={compact ? '' : 'grid md:grid-cols-[10rem_1fr]'}>
                {!compact && (
                    <aside className="hidden border-r border-slate-200 bg-slate-50 p-4 md:block">
                        <p className="mb-4 text-xs font-semibold text-slate-500">Operations</p>
                        <ul className="space-y-2 text-xs font-medium">
                            {[
                                ['Overview', LayoutDashboard],
                                ['Riders', UsersRound],
                                ['Vehicles', Bike],
                                ['Collections', Wallet],
                                ['Approvals', ClipboardList],
                            ].map(([label, Icon], index) => {
                                const NavIcon = Icon as typeof LayoutDashboard;
                                return (
                                    <li
                                        key={String(label)}
                                        className={`flex items-center gap-2 rounded-lg p-2 ${index === 0 ? 'bg-blue-100 text-blue-800' : 'text-slate-600'}`}
                                    >
                                        <NavIcon size={15} aria-hidden="true" />
                                        {String(label)}
                                    </li>
                                );
                            })}
                        </ul>
                    </aside>
                )}
                <div className="min-w-0 bg-slate-50/65 p-3 sm:p-5">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {metrics.map(({ label, value, icon: Icon }) => (
                            <div
                                key={label}
                                className="rounded-lg border border-slate-200 bg-white p-2.5 sm:p-3"
                            >
                                <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-600 sm:text-xs">
                                    <Icon size={13} className="shrink-0 text-blue-700" aria-hidden="true" />
                                    {label}
                                </div>
                                <p className="mt-1.5 text-sm font-bold tabular-nums sm:text-base">{value}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-xs font-semibold">Revenue & expenses</h3>
                            <div className="flex gap-2 text-[10px] text-slate-600">
                                <span className="before:mr-1 before:inline-block before:size-2 before:rounded-sm before:bg-blue-600">
                                    Revenue
                                </span>
                                <span className="before:mr-1 before:inline-block before:size-2 before:rounded-sm before:bg-emerald-500">
                                    Expenses
                                </span>
                            </div>
                        </div>
                        <div
                            className="mt-2 grid grid-cols-7 gap-2"
                            role="img"
                            aria-label="Illustrative weekly revenue and expenses. Revenue exceeds expenses each day and is highest on Sunday."
                        >
                            {daily.map(({ day, revenue, expenses }) => (
                                <div key={day}>
                                    <div className="flex h-20 items-end justify-center gap-1 border-b border-slate-200 sm:h-24">
                                        <div
                                            className="w-1/3 max-w-7 rounded-t-sm bg-blue-600"
                                            style={{ height: `${revenue}%` }}
                                        />
                                        <div
                                            className="w-1/3 max-w-7 rounded-t-sm bg-emerald-500"
                                            style={{ height: `${expenses}%` }}
                                        />
                                    </div>
                                    <p
                                        aria-hidden="true"
                                        className="pt-1 text-center text-[9px] text-slate-600"
                                    >
                                        {day}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
                        <table className="w-full text-left text-[10px] sm:text-xs">
                            <caption className="px-3 pt-3 pb-2 text-left font-semibold">
                                Recent rider collections
                            </caption>
                            <thead className="bg-slate-50 text-slate-600">
                                <tr>
                                    {['Rider', 'Branch', 'Collection', 'Status'].map((text) => (
                                        <th scope="col" key={text} className="px-2 py-2 font-medium sm:px-3">
                                            {text}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {riders.map(([rider, branch, amount, status]) => (
                                    <tr key={rider} className="border-t border-slate-100">
                                        <th scope="row" className="px-2 py-2 font-semibold sm:px-3">
                                            {rider}
                                        </th>
                                        <td className="px-2 sm:px-3">{branch}</td>
                                        <td className="px-2 whitespace-nowrap tabular-nums sm:px-3">
                                            {amount}
                                        </td>
                                        <td
                                            className={`px-2 font-medium sm:px-3 ${status === 'Pending' ? 'text-amber-800' : 'text-emerald-800'}`}
                                        >
                                            {status}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {!compact && (
                        <dl className="mt-3 grid gap-2 sm:grid-cols-3">
                            {[
                                ['Vehicle availability', '132 of 156 available'],
                                ['Pending approvals', '8 to review'],
                                ['Monthly performance', 'रु 2.34M in collections'],
                            ].map(([label, value]) => (
                                <div key={label} className="rounded-lg border border-slate-200 bg-white p-3">
                                    <dt className="text-xs text-slate-600">{label}</dt>
                                    <dd className="mt-2 text-sm font-bold">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </div>
            </div>
        </figure>
    );
}

export function DashboardPreview() {
    return (
        <section className="border-y border-slate-200 bg-blue-50/60">
            <div className="fleet-wrap py-16 sm:py-22">
                <SectionHeading
                    label="Product preview"
                    title="A clear view of the day’s operations"
                    description="See collections, fleet availability, and pending work together in an illustrative FleetOps workspace."
                />
                <Dashboard />
            </div>
        </section>
    );
}
