import { Link } from '@inertiajs/react';
import { CheckCircle2, Plus, ShieldCheck, Zap } from 'lucide-react';
import { createAdPage } from '@/actions/App/Http/Controllers/web/AdController';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';

export default function HomeGuestCta() {
    const { tHome } = useTranslations();

    const points = [
        tHome('guest_cta_point_1'),
        tHome('guest_cta_point_2'),
        tHome('guest_cta_point_3'),
    ];

    return (
        <section className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-amber-500/10 p-6 shadow-xs sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl space-y-3">
                    <Badge className="gap-1.5 bg-primary text-primary-foreground">
                        <Zap className="size-3.5" />
                        <span>{tHome('guest_cta_badge')}</span>
                    </Badge>

                    <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {tHome('guest_cta_title')}
                    </h2>

                    <p className="text-sm text-muted-foreground sm:text-base">
                        {tHome('guest_cta_subtitle')}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                        {points.map((point) => (
                            <span
                                key={point}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground sm:text-sm"
                            >
                                <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
                                {point}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex shrink-0 flex-col items-stretch gap-2 sm:flex-row lg:flex-col">
                    <Button
                        asChild
                        size="lg"
                        className="gap-2 rounded-full px-6 shadow-sm"
                    >
                        <Link href={createAdPage()}>
                            <Plus className="size-4" />
                            <span>{tHome('guest_cta_button')}</span>
                        </Link>
                    </Button>

                    <span className="inline-flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                        <ShieldCheck className="size-3.5 text-primary" />
                        {tHome('guest_badge')}
                    </span>
                </div>
            </div>
        </section>
    );
}
