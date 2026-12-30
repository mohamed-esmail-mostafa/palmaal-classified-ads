import { Category } from '@/types/category'
import { Link } from '@inertiajs/react'
import React from 'react'

export default function HomeCategoryItem({ category }:{category:Category}) {
    return (
        <Link
            key={category.id}
            href={`/show/sub/categories/${category.slug}`}
            className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card transition-all duration-200 hover:border-primary/50 hover:bg-accent hover:shadow-sm"
        >
            <div className="flex h-30 w-full items-center justify-center overflow-hidden rounded-md bg-muted">
                {category.image ? (
                    <img
                        src={category.image}
                        alt={category.title_ar}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                ) : (
                    <span className="text-3xl text-muted-foreground">
                        <i className="ri-folder-3-line" />
                    </span>
                )}
            </div>

            <span className="text-center py-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                {category.title_ar}
            </span>
        </Link>
    )
}
