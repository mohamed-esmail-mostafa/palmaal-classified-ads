import { router } from '@inertiajs/react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { destroy } from '@/actions/App/Http/Controllers/web/CategoryController';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import useTranslations from '@/hooks/use-translations';
import {
    countDescendants,
    getCategoryDisplayTitle,
    type Category,
} from './category-types';

interface DeleteCategoryDialogProps {
    category: Category | null;
    onOpenChange: (open: boolean) => void;
}

export default function DeleteCategoryDialog({
    category,
    onOpenChange,
}: DeleteCategoryDialogProps) {
    const { tCategories, isArabic } = useTranslations();
    const [deleting, setDeleting] = useState(false);

    const categoryName = category
        ? getCategoryDisplayTitle(category, isArabic).primary
        : '';
    const descendantsCount = category ? countDescendants(category) : 0;

    const handleConfirmDelete = () => {
        if (!category) {
            return;
        }

        setDeleting(true);
        router.delete(destroy.url(category.id), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(tCategories('category_deleted'));
                onOpenChange(false);
            },
            onError: () => {
                toast.error(tCategories('category_delete_error'));
            },
            onFinish: () => {
                setDeleting(false);
            },
        });
    };

    return (
        <Dialog open={category !== null} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader className="text-start sm:text-start">
                    <div className="mb-2 flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                        <AlertTriangle className="size-5" />
                    </div>

                    <DialogTitle>
                        {tCategories('confirm_delete_title')}
                    </DialogTitle>

                    <DialogDescription>
                        {tCategories('confirm_delete_description', {
                            name: categoryName,
                        })}
                    </DialogDescription>

                    {descendantsCount > 0 && (
                        <p className="mt-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive">
                            {tCategories('confirm_delete_children_warning', {
                                count: descendantsCount,
                            })}
                        </p>
                    )}
                </DialogHeader>

                <DialogFooter className="pt-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={deleting}
                    >
                        {tCategories('cancel')}
                    </Button>

                    <Button
                        type="button"
                        variant="destructive"
                        onClick={handleConfirmDelete}
                        disabled={deleting}
                    >
                        {deleting && (
                            <Loader2 className="size-4 animate-spin" />
                        )}
                        {deleting
                            ? tCategories('deleting')
                            : tCategories('delete')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
