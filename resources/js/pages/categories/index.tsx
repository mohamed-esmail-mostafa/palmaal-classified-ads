import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import AdminLayout from '@/layouts/admin-layout';
import CategoryFormDialog from './components/category-form-dialog';
import CategoryList from './components/category-list';
import CategoryStats from './components/category-stats';
import CategoryToolbar from './components/category-toolbar';
import {
    collectCategoryIds,
    filterCategoryTree,
    type Category,
    type CategoryStatusFilter,
} from './components/category-types';
import DeleteCategoryDialog from './components/delete-category-dialog';

interface CategoriesPageProps {
    categories: Category[];
}

export default function CategoriesPage({ categories }: CategoriesPageProps) {
    const { tCategories } = useTranslations();

    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] =
        useState<CategoryStatusFilter>('all');
    const [collapsedIds, setCollapsedIds] = useState<Set<number>>(
        () => new Set(),
    );

    const [formOpen, setFormOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(
        null,
    );
    const [defaultParentId, setDefaultParentId] = useState<number | null>(null);
    const [deletingCategory, setDeletingCategory] = useState<Category | null>(
        null,
    );

    const filteredCategories = useMemo(
        () => filterCategoryTree(categories, searchQuery, statusFilter),
        [categories, searchQuery, statusFilter],
    );

    const allCategoryIds = useMemo(
        () => collectCategoryIds(filteredCategories),
        [filteredCategories],
    );

    const hasExpandableParents = useMemo(
        () =>
            filteredCategories.some(
                (category) => (category.children?.length ?? 0) > 0,
            ),
        [filteredCategories],
    );

    const expandedIds = useMemo(() => {
        if (searchQuery.trim() !== '') {
            return new Set(allCategoryIds);
        }

        return new Set(allCategoryIds.filter((id) => !collapsedIds.has(id)));
    }, [allCategoryIds, collapsedIds, searchQuery]);

    const toggleExpand = (id: number) => {
        setCollapsedIds((previous) => {
            const next = new Set(previous);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    const expandAll = () => {
        setCollapsedIds(new Set());
    };

    const collapseAll = () => {
        setCollapsedIds(new Set(allCategoryIds));
    };

    const openCreateDialog = () => {
        setEditingCategory(null);
        setDefaultParentId(null);
        setFormOpen(true);
    };

    const openAddSubcategoryDialog = (parentCategory: Category) => {
        setEditingCategory(null);
        setDefaultParentId(parentCategory.id);
        setCollapsedIds((previous) => {
            const next = new Set(previous);
            next.delete(parentCategory.id);
            return next;
        });
        setFormOpen(true);
    };

    const openEditDialog = (category: Category) => {
        setEditingCategory(category);
        setDefaultParentId(null);
        setFormOpen(true);
    };

    const handleFormOpenChange = (open: boolean) => {
        setFormOpen(open);
        if (!open) {
            setEditingCategory(null);
            setDefaultParentId(null);
        }
    };

    const handleDeleteOpenChange = (open: boolean) => {
        if (!open) {
            setDeletingCategory(null);
        }
    };

    const resetFilters = () => {
        setSearchQuery('');
        setStatusFilter('all');
    };

    return (
        <AdminLayout title={tCategories('title')}>
            <Head title={tCategories('title')} />

            <div className="space-y-6">
                <PageHeader
                    title={tCategories('title')}
                    subtitle={tCategories('subtitle')}
                >
                    <Button type="button" onClick={openCreateDialog}>
                        <Plus className="size-4" />
                        {tCategories('add_category')}
                    </Button>
                </PageHeader>

                <CategoryStats categories={categories} />

                <CategoryToolbar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    statusFilter={statusFilter}
                    onStatusFilterChange={setStatusFilter}
                    filteredParentCount={filteredCategories.length}
                    hasExpandableParents={hasExpandableParents}
                    onExpandAll={expandAll}
                    onCollapseAll={collapseAll}
                />

                <CategoryList
                    categories={filteredCategories}
                    hasAnyCategories={categories.length > 0}
                    expandedIds={expandedIds}
                    onToggleExpand={toggleExpand}
                    onAddSubcategory={openAddSubcategoryDialog}
                    onEdit={openEditDialog}
                    onDelete={setDeletingCategory}
                    onCreate={openCreateDialog}
                    onResetFilters={resetFilters}
                />
            </div>

            <CategoryFormDialog
                open={formOpen}
                onOpenChange={handleFormOpenChange}
                editingCategory={editingCategory}
                defaultParentId={defaultParentId}
                categories={categories}
            />

            <DeleteCategoryDialog
                category={deletingCategory}
                onOpenChange={handleDeleteOpenChange}
            />
        </AdminLayout>
    );
}


