import { CheckCircle2, EyeOff, Images, MousePointerClick } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import type { Banner } from './banner-types';

interface BannerStatsProps {
    banners: Banner[];
}

export default function BannerStats({ banners }: BannerStatsProps) {
    const { tBanners } = useTranslations();

    const totalCount = banners.length;
    const activeCount = banners.filter((banner) => banner.is_active).length;
    const inactiveCount = totalCount - activeCount;
    const withButtonCount = banners.filter((banner) =>
        Boolean(banner.button_text?.trim() || banner.button_url?.trim()),
    ).length;

    const stats = [
        {
            key: 'total',
            label: tBanners('stats_total'),
            value: totalCount,
            icon: Images,
            accentClass: 'bg-primary/10 text-primary dark:bg-primary/20',
        },
        {
            key: 'active',
            label: tBanners('stats_active'),
            value: activeCount,
            icon: CheckCircle2,
            accentClass:
                'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
        },
        {
            key: 'inactive',
            label: tBanners('stats_inactive'),
            value: inactiveCount,
            icon: EyeOff,
            accentClass:
                'bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400',
        },
        {
            key: 'button',
            label: tBanners('stats_with_button'),
            value: withButtonCount,
            icon: MousePointerClick,
            accentClass:
                'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <Card
                        key={stat.key}
                        className="border-gray-200/80 py-4 shadow-xs dark:border-gray-800"
                    >
                        <CardContent className="flex items-center justify-between gap-4 px-5">
                            <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    {stat.label}
                                </p>
                                <p className="text-2xl font-bold tracking-tight tabular-nums">
                                    {stat.value}
                                </p>
                            </div>

                            <div
                                className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${stat.accentClass}`}
                            >
                                <Icon className="size-5" />
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
