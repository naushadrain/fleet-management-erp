export function SectionHeading({
    label,
    title,
    description,
}: {
    label: string;
    title: string;
    description?: string;
}) {
    return (
        <div className="mb-9 max-w-2xl">
            <p className="fleet-label">{label}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            {description && <p className="mt-4 leading-relaxed text-slate-600">{description}</p>}
        </div>
    );
}
