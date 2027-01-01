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
import CategoryChildrenCard from './category-children-card';
import CategoryChildrenList from './category-children-list';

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
           <CategoryChildrenList item={item} />
        );
    }

    return (
       <CategoryChildrenCard item={item} />
    );
}
