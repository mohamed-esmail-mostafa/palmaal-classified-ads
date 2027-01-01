import useTranslations from '@/hooks/use-translations';
import {
    getPublicCategoryTitle,
    Category,
    type CategoryChild,
    type CategoryViewMode,
} from '@/types/category';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import CategoryImagePreview from './category-image-preview';
import { cn } from '@/lib/utils';

export default function CategoryChildrenList({ item }: { item: CategoryChild }) {
    const { isArabic, tCategories } = useTranslations();
        const title = getPublicCategoryTitle(item, isArabic);
  return (
     <Link
                // href={`/show/ads/by/category/${item.slug}`}
                // href={`/show/ads?category=${item.slug}&place=${selectedPlace ?? ''}`}
                href={`/show/ads?category=${item.slug}&place=${''}`}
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
  )
}
