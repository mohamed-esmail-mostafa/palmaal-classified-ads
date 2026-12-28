import { CheckCircle2, Clock3, Layers, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import type { AdminAd } from './admin-ad-types';

interface AdminAdsStatsProps {
    ads: AdminAd[];
    totalCount: number;
}

export default function AdminAdsStats({ ads, totalCount }: AdminAdsStatsProps) {
    const { tAds } = useTranslations();

    const pendingCount = ads.filter((ad) => ad.status === 'pending').length;
    const approvedCount = ads.filter((ad) => ad.status === 'approved').length;
    const featuredCount = ads.filter((ad) => ad.featured).length;

    const stats = [
        {
            key: 'total',
            label: tAds('stats_total'),
            value: totalCount,
            icon: Layers,
            accentClass: 'bg-primary/10 text-primary dark:bg-primary/20',
        },
        {
            key: 'pending',
            label: tAds('stats_pending'),
            value: pendingCount,
            icon: Clock3,
            accentClass:
                'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
        },
        {
            key: 'approved',
            label: tAds('stats_approved'),
            value: approvedCount,
            icon: CheckCircle2,
            accentClass:
                'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
        },
        {
            key: 'featured',
            label: tAds('stats_featured'),
            value: featuredCount,
            icon: Sparkles,
            accentClass:
                'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400',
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
