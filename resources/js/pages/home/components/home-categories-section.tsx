import { ChevronRight, FolderTree, Layers, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { getHomeCategoryLabel, type HomeCategory } from './home-types';

interface HomeCategoriesSectionProps {
    categories: HomeCategory[];
    isLoading: boolean;
    isError: boolean;
    onRetry: () => void;
    selectedCategoryId: number | null;
    onSelectCategory: (categoryId: number | null) => void;
}

export default function HomeCategoriesSection({
    categories,
    isLoading,
    isError,
    onRetry,
    selectedCategoryId,
    onSelectCategory,
}: HomeCategoriesSectionProps) {
    const { isArabic, tHome } = useTranslations();

    const activeCategories = categories.filter(
        (category) => category.is_active !== false,
    );

    const findParentForSelected = (): HomeCategory | null => {
        if (selectedCategoryId === null) {
            return null;
        }

        for (const root of activeCategories) {
            if (root.id === selectedCategoryId) {
                return root;
            }
            if (
                (root.children ?? []).some(
                    (child) => child.id === selectedCategoryId,
                )
            ) {
                return root;
            }
        }

        return null;
    };

    const activeParent = findParentForSelected();
    const activeChildren = (activeParent?.children ?? []).filter(
        (child) => child.is_active !== false,
    );

    return (
        <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                    <h2 className="text-xl font-bold tracking-tight text-foreground">
                        {tHome('categories_title')}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {tHome('categories_subtitle')}
                    </p>
                </div>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <Skeleton key={index} className="h-24 rounded-xl" />
                    ))}
                </div>
            ) : isError ? (
                <div className="flex items-center justify-between rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    <span>{tHome('categories_error')}</span>
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={onRetry}
                        className="gap-1.5"
                    >
                        <RefreshCw className="size-3.5" />
                        {tHome('retry')}
                    </Button>
                </div>
            ) : (
                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        <button
                            type="button"
                            onClick={() => onSelectCategory(null)}
                            className={cn(
                                'flex flex-col items-start justify-between gap-3 rounded-xl border p-4 text-start transition-all',
                                selectedCategoryId === null
                                    ? 'border-primary bg-primary text-primary-foreground shadow-xs'
                                    : 'border-gray-200/80 bg-white hover:border-primary/40 hover:bg-muted/40 dark:border-gray-800 dark:bg-gray-900',
                            )}
                        >
                            <div
                                className={cn(
                                    'flex size-10 items-center justify-center rounded-lg',
                                    selectedCategoryId === null
                                        ? 'bg-white/20 text-white'
                                        : 'bg-primary/10 text-primary',
                                )}
                            >
                                <Layers className="size-5" />
                            </div>
                            <span className="text-sm font-semibold">
                                {tHome('all_categories')}
                            </span>
                        </button>

                        {activeCategories.map((category) => {
                            const isSelected =
                                selectedCategoryId === category.id ||
                                activeParent?.id === category.id;
                            const label = getHomeCategoryLabel(
                                category,
                                isArabic,
                            );
                            const childCount = (category.children ?? []).filter(
                                (item) => item.is_active !== false,
                            ).length;

                            return (
                                <button
                                    key={category.id}
                                    type="button"
                                    onClick={() =>
                                        onSelectCategory(
                                            selectedCategoryId === category.id
                                                ? null
                                                : category.id,
                                        )
                                    }
                                    className={cn(
                                        'flex flex-col items-start justify-between gap-3 rounded-xl border p-4 text-start transition-all',
                                        isSelected
                                            ? 'border-primary bg-primary text-primary-foreground shadow-xs'
                                            : 'border-gray-200/80 bg-white hover:border-primary/40 hover:bg-muted/40 dark:border-gray-800 dark:bg-gray-900',
                                    )}
                                >
                                    <div className="flex w-full items-center justify-between gap-2">
                                        <div
                                            className={cn(
                                                'flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg',
                                                isSelected
                                                    ? 'bg-white/20 text-white'
                                                    : 'bg-primary/10 text-primary',
                                            )}
                                        >
                                            {category.image ? (
                                                <img
                                                    src={category.image}
                                                    alt={label}
                                                    className="size-full object-cover"
                                                />
                                            ) : (
                                                <FolderTree className="size-5" />
                                            )}
                                        </div>

                                        {childCount > 0 && (
                                            <Badge
                                                variant={
                                                    isSelected
                                                        ? 'secondary'
                                                        : 'outline'
                                                }
                                                className="text-[10px]"
                                            >
                                                {tHome('subcategories_count', {
                                                    count: childCount,
                                                })}
                                            </Badge>
                                        )}
                                    </div>

                                    <span className="line-clamp-1 text-sm font-semibold">
                                        {label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {activeParent && activeChildren.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200/80 bg-white p-3 dark:border-gray-800 dark:bg-gray-900">
                            <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                                <ChevronRight
                                    className={cn(
                                        'size-3.5 text-primary',
                                        isArabic && 'rotate-180',
                                    )}
                                />
                                {tHome('subcategories_in', {
                                    name: getHomeCategoryLabel(
                                        activeParent,
                                        isArabic,
                                    ),
                                })}
                            </span>

                            <Button
                                type="button"
                                size="sm"
                                variant={
                                    selectedCategoryId === activeParent.id
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() =>
                                    onSelectCategory(activeParent.id)
                                }
                                className="h-7 rounded-full px-3 text-xs"
                            >
                                {tHome('all_in_category', {
                                    name: getHomeCategoryLabel(
                                        activeParent,
                                        isArabic,
                                    ),
                                })}
                            </Button>

                            {activeChildren.map((child) => (
                                <Button
                                    key={child.id}
                                    type="button"
                                    size="sm"
                                    variant={
                                        selectedCategoryId === child.id
                                            ? 'default'
                                            : 'outline'
                                    }
                                    onClick={() =>
                                        onSelectCategory(
                                            selectedCategoryId === child.id
                                                ? activeParent.id
                                                : child.id,
                                        )
                                    }
                                    className="h-7 rounded-full px-3 text-xs"
                                >
                                    {getHomeCategoryLabel(child, isArabic)}
                                </Button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}
