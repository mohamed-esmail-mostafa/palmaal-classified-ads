import { router } from '@inertiajs/react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { destroy } from '@/actions/App/Http/Controllers/web/AdController';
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
import type { AdminAd } from './admin-ad-types';

interface AdminAdDeleteDialogProps {
    ad: AdminAd | null;
    onOpenChange: (open: boolean) => void;
    onDeleted: () => void;
}

export default function AdminAdDeleteDialog({
    ad,
    onOpenChange,
    onDeleted,
}: AdminAdDeleteDialogProps) {
    const { tAds } = useTranslations();
    const [deleting, setDeleting] = useState(false);

    const handleConfirmDelete = () => {
        if (!ad) {
            return;
        }

        setDeleting(true);
        router.delete(destroy.url(ad.id), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(tAds('ad_deleted'));
                onDeleted();
                onOpenChange(false);
            },
            onError: () => {
                toast.error(tAds('ad_delete_error'));
            },
            onFinish: () => {
                setDeleting(false);
            },
        });
    };

    return (
        <Dialog open={ad !== null} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader className="text-start sm:text-start">
                    <div className="mb-2 flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                        <AlertTriangle className="size-5" />
                    </div>

                    <DialogTitle>{tAds('confirm_delete_title')}</DialogTitle>

                    <DialogDescription>
                        {tAds('confirm_delete_description', {
                            title: ad?.title ?? '',
                        })}
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter className="pt-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={deleting}
                    >
                        {tAds('cancel')}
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
                        {deleting ? tAds('deleting') : tAds('delete')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
