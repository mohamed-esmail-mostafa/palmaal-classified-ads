import { router } from '@inertiajs/react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { destroy } from '@/actions/App/Http/Controllers/web/BannerController';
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
import type { Banner } from './banner-types';

interface DeleteBannerDialogProps {
    banner: Banner | null;
    onOpenChange: (open: boolean) => void;
}

export default function DeleteBannerDialog({
    banner,
    onOpenChange,
}: DeleteBannerDialogProps) {
    const { tBanners } = useTranslations();
    const [deleting, setDeleting] = useState(false);

    const handleConfirmDelete = () => {
        if (!banner) {
            return;
        }

        setDeleting(true);
        router.delete(destroy.url(banner.id), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(tBanners('banner_deleted'));
                onOpenChange(false);
            },
            onError: () => {
                toast.error(tBanners('banner_delete_error'));
            },
            onFinish: () => {
                setDeleting(false);
            },
        });
    };

    return (
        <Dialog open={banner !== null} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader className="text-start sm:text-start">
                    <div className="mb-2 flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                        <AlertTriangle className="size-5" />
                    </div>

                    <DialogTitle>
                        {tBanners('confirm_delete_title')}
                    </DialogTitle>

                    <DialogDescription>
                        {tBanners('confirm_delete_description', {
                            title: banner?.title ?? '',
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
                        {tBanners('cancel')}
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
                        {deleting ? tBanners('deleting') : tBanners('delete')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
