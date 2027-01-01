import React from 'react'
import CategoryImagePreview from './category-image-preview'
import { Link } from '@inertiajs/react'
import {
    getPublicCategoryTitle,
    Category,
    type CategoryChild,
    type CategoryViewMode,
} from '@/types/category';
import useTranslations from '@/hooks/use-translations';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CategoryChildrenCard({ item }: { item: CategoryChild }) {
    const { isArabic, tCategories } = useTranslations();
    const title = getPublicCategoryTitle(item, isArabic);
    return (
        <Link
            href={'#'}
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
    )
}
