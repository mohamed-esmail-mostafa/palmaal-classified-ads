import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { showSubCategories } from '@/actions/App/Http/Controllers/web/CategoryController';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import {
    getPublicCategoryTitle,
    type CategoryChild,
    type CategoryViewMode,
} from '@/types/category';
import CategoryImagePreview from './category-image-preview';

interface CategoryChildrenItemProps {
    item: CategoryChild;
    viewMode: CategoryViewMode;
}

export default function CategoryChildrenItem({
    item,
    viewMode,
}: CategoryChildrenItemProps) {
    const { isArabic, tCategories } = useTranslations();
    const title = getPublicCategoryTitle(item, isArabic);

    if (viewMode === 'list') {
        return (
            <Link
                href={showSubCategories(item.slug)}
                prefetch
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card p-3 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:p-4"
            >
                <div className="flex min-w-0 flex-1 items-center gap-3.5 sm:gap-4">
                    <CategoryImagePreview
                        image={item.image}
                        title={title}
                        variant="list"
                    />

                    <div className="min-w-0 flex-1 space-y-1">
                        <h3 className="truncate text-sm font-bold text-foreground transition-colors group-hover:text-primary sm:text-base">
                            {title}
                        </h3>

                        {item.description && (
                            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                {item.description}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors group-hover:text-primary">
                    <span className="hidden sm:inline">
                        {tCategories('browse_subcategory')}
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-xl border border-border/80 bg-muted/40 transition-all duration-200 group-hover:border-primary/30 group-hover:bg-primary/10 group-hover:text-primary">
                        <ArrowRight
                            className={cn(
                                'size-4 transition-transform duration-200',
                                isArabic
                                    ? 'rotate-180 group-hover:-translate-x-0.5'
                                    : 'group-hover:translate-x-0.5',
                            )}
                        />
                    </span>
                </div>
            </Link>
        );
    }

    return (
        <Link
            href={showSubCategories(item.slug)}
            prefetch
            className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card p-3 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-4"
        >
            <CategoryImagePreview
                image={item.image}
                title={title}
                variant="grid"
                className="mb-3.5"
            />

            <div className="flex flex-1 flex-col justify-between gap-2">
                <div className="space-y-1">
                    <h3 className="line-clamp-2 text-sm leading-snug font-bold text-foreground transition-colors group-hover:text-primary sm:text-base">
                        {title}
                    </h3>

                    {item.description && (
                        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                            {item.description}
                        </p>
                    )}
                </div>

                <div className="flex items-center justify-between pt-1 text-xs font-semibold text-muted-foreground transition-colors group-hover:text-primary">
                    <span>{tCategories('browse_subcategory')}</span>
                    <ArrowRight
                        className={cn(
                            'size-4 transition-transform duration-200',
                            isArabic
                                ? 'rotate-180 group-hover:-translate-x-0.5'
                                : 'group-hover:translate-x-0.5',
                        )}
                    />
                </div>
            </div>
        </Link>
    );
}
