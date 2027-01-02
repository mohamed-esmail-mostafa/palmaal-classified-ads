import useTranslations from '@/hooks/use-translations'
import { Category } from '@/types/category'
import { Link } from '@inertiajs/react'
import React from 'react'

export default function HomeCategoryItem({ category }:{category:Category}) {
    const {isArabic}=useTranslations()
    return (
        <Link
            key={category.id}
            href={`/show/sub/categories/${category.slug}`}
            className="group flex flex-col items-center gap-3 rounded-xl border border-border overflow-hidden bg-card transition-all duration-200 hover:border-primary/50 hover:bg-accent hover:shadow-sm"
        >
            <div className="flex h-25 w-full items-center justify-center overflow-hidden rounded-md bg-muted">
                {category.image ? (
                    <img
                        src={category.image}
                        alt={category.title_ar}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                ) : (
                     <span className="px-3 text-center text-md font-normal text-primary/70 transition-all duration-300 group-hover:scale-110 group-hover:text-primary">
                        {isArabic ? category.title_ar : category.title_en }
                    </span>
                )}
            </div>

            <span className="text-center py-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                {category.title_ar}
            </span>
        </Link>
    )
}
