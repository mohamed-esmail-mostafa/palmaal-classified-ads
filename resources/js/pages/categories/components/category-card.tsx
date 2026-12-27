import {
    ChevronDown,
    ChevronRight,
    FolderOpen,
    FolderPlus,
    ImageIcon,
    Pencil,
    Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { getCategoryDisplayTitle, type Category } from './category-types';

interface CategoryCardProps {
    category: Category;
    depth?: number;
    expandedIds: Set<number>;
    onToggleExpand: (id: number) => void;
    onAddSubcategory: (parentCategory: Category) => void;
    onEdit: (category: Category) => void;
    onDelete: (category: Category) => void;
}

export default function CategoryCard({
    category,
    depth = 0,
    expandedIds,
    onToggleExpand,
    onAddSubcategory,
    onEdit,
    onDelete,
}: CategoryCardProps) {
    const { tCategories, isArabic } = useTranslations();

    const children = category.children ?? [];
    const hasChildren = children.length > 0;
    const isExpanded = expandedIds.has(category.id);
    const isRoot = depth === 0;
    const { primary, secondary } = getCategoryDisplayTitle(category, isArabic);

    return (
        <div
            className={cn(
                isRoot
                    ? 'overflow-hidden rounded-xl border border-gray-200/80 bg-white shadow-xs transition-shadow hover:shadow-sm dark:border-gray-800 dark:bg-gray-900'
                    : 'relative rounded-lg border border-gray-200/70 bg-muted/30 transition-colors hover:bg-muted/50 dark:border-gray-800/80 dark:bg-gray-950/40',
            )}
        >
            <div
                className={cn(
                    'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
                    isRoot ? 'p-4' : 'p-3',
                )}
            >
                <div className="flex min-w-0 items-start gap-3 sm:items-center">
                    {hasChildren ? (
                        <button
                            type="button"
                            onClick={() => onToggleExpand(category.id)}
                            aria-expanded={isExpanded}
                            aria-label={primary}
                            className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:mt-0 dark:border-gray-800"
                        >
                            {isExpanded ? (
                                <ChevronDown className="size-4" />
                            ) : (
                                <ChevronRight
                                    className={cn(
                                        'size-4',
                                        isArabic && 'rotate-180',
                                    )}
                                />
                            )}
                        </button>
                    ) : (
                        <div className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground/50 sm:mt-0">
                            <FolderOpen className="size-4" />
                        </div>
                    )}

                    <div
                        className={cn(
                            'flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200/80 bg-muted/50 dark:border-gray-800',
                            isRoot ? 'size-12' : 'size-10',
                        )}
                    >
                        {category.image ? (
                            <img
                                src={category.image}
                                alt={primary}
                                className="size-full object-cover"
                            />
                        ) : (
                            <ImageIcon className="size-5 text-muted-foreground/60" />
                        )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h3
                                className={cn(
                                    'truncate font-semibold text-foreground',
                                    isRoot ? 'text-base' : 'text-sm',
                                )}
                            >
                                {primary}
                            </h3>

                            {secondary && (
                                <span className="truncate text-xs text-muted-foreground">
                                    ({secondary})
                                </span>
                            )}

                            <Badge
                                variant={
                                    category.is_active ? 'default' : 'secondary'
                                }
                                className={cn(
                                    'text-[11px]',
                                    category.is_active
                                        ? 'bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-300'
                                        : 'text-muted-foreground',
                                )}
                            >
                                {category.is_active
                                    ? tCategories('active')
                                    : tCategories('inactive')}
                            </Badge>

                            {hasChildren && (
                                <Badge
                                    variant="outline"
                                    className="text-[11px] font-medium"
                                >
                                    {tCategories('subcategories_count', {
                                        count: children.length,
                                    })}
                                </Badge>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                            <span dir="ltr" className="font-mono">
                                /{category.slug}
                            </span>

                            <span>
                                {tCategories('sort_order')}:{' '}
                                <strong className="font-medium text-foreground tabular-nums">
                                    {category.sort_order}
                                </strong>
                            </span>

                            {category.description ? (
                                <span className="line-clamp-1 max-w-md">
                                    {category.description}
                                </span>
                            ) : (
                                <span className="italic opacity-70">
                                    {tCategories('no_description')}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex shrink-0 items-center justify-end gap-2">
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => onAddSubcategory(category)}
                        title={tCategories('add_subcategory')}
                        className="h-8 gap-1.5 px-2.5 text-xs"
                    >
                        <FolderPlus className="size-3.5" />
                        <span className="hidden sm:inline">
                            {tCategories('add_subcategory')}
                        </span>
                    </Button>

                    <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        aria-label={tCategories('edit')}
                        title={tCategories('edit')}
                        onClick={() => onEdit(category)}
                        className="size-8"
                    >
                        <Pencil className="size-3.5" />
                    </Button>

                    <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        aria-label={tCategories('delete')}
                        title={tCategories('delete')}
                        onClick={() => onDelete(category)}
                        className="size-8"
                    >
                        <Trash2 className="size-3.5" />
                    </Button>
                </div>
            </div>

            {hasChildren && isExpanded && (
                <div
                    className={cn(
                        'space-y-2 border-t border-gray-100 bg-gray-50/60 p-3 dark:border-gray-800/80 dark:bg-gray-950/30',
                        isRoot ? 'ps-5 sm:ps-8' : 'ps-4 sm:ps-6',
                    )}
                >
                    <div className="space-y-2 border-s-2 border-primary/20 ps-3 sm:ps-4">
                        {children.map((child) => (
                            <CategoryCard
                                key={child.id}
                                category={child}
                                depth={depth + 1}
                                expandedIds={expandedIds}
                                onToggleExpand={onToggleExpand}
                                onAddSubcategory={onAddSubcategory}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
