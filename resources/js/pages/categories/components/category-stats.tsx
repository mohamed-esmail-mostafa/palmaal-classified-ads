import { CheckCircle2, FolderTree, Layers, Tags } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import { flattenCategories, type Category } from './category-types';

interface CategoryStatsProps {
    categories: Category[];
}

export default function CategoryStats({ categories }: CategoryStatsProps) {
    const { tCategories } = useTranslations();

    const allCategories = flattenCategories(categories).map(
        (item) => item.category,
    );
    const parentCount = categories.length;
    const childCount = allCategories.length - parentCount;
    const activeCount = allCategories.filter((item) => item.is_active).length;

    const stats = [
        {
            key: 'total',
            label: tCategories('stats_total'),
            value: allCategories.length,
            icon: Layers,
            accentClass: 'bg-primary/10 text-primary dark:bg-primary/20',
        },
        {
            key: 'parents',
            label: tCategories('stats_parents'),
            value: parentCount,
            icon: Tags,
            accentClass:
                'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400',
        },
        {
            key: 'children',
            label: tCategories('stats_children'),
            value: childCount,
            icon: FolderTree,
            accentClass:
                'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
        },
        {
            key: 'active',
            label: tCategories('stats_active'),
            value: activeCount,
            icon: CheckCircle2,
            accentClass:
                'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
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
