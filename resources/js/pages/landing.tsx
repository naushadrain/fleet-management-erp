import { Benefits } from '@/components/landing/benefits';
import { DashboardPreview } from '@/components/landing/dashboard';
import { Faq } from '@/components/landing/faq';
import { Features } from '@/components/landing/features';
import { FinalCta } from '@/components/landing/final-cta';
import { Contact } from '@/components/landing/footer';
import { Hero } from '@/components/landing/hero';
import { Pricing } from '@/components/landing/pricing';
import type { Plan } from '@/components/landing/pricing';
import { Problems } from '@/components/landing/problems';
import { Security } from '@/components/landing/security';
import { Solutions } from '@/components/landing/solutions';
import { Workflow } from '@/components/landing/workflow';
import { PublicLayout } from '@/layouts/public-layout';

export default function Landing({
    contactEmail,
    plans,
    year,
}: {
    contactEmail: string | null;
    plans: Plan[];
    year: number;
}) {
    return (
        <PublicLayout year={year}>
            <Hero />
            <Problems />
            <Features />
            <Workflow />
            <Solutions />
            <DashboardPreview />
            <Benefits />
            <Pricing plans={plans} />
            <Security />
            <Faq />
            <FinalCta />
            <Contact email={contactEmail} />
        </PublicLayout>
    );
}
