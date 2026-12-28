import { Link, usePage } from '@inertiajs/react';

import AppLogoIcon from '@/components/app-logo-icon';
import useSettings from '@/hooks/settings/use-settings';

export default function AppLogo() {
    const { name } = usePage().props;
    const { getSettingValue, getSetting , settings} = useSettings();
    const logo = getSettingValue('logo', 'Logo');
    const app_name = getSettingValue('siteNameAr', 'Site Name');
    return (
        <>
            {/* <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <AppLogoIcon className="size-5 fill-current text-white dark:text-black" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    {name}
                </span>
            </div> */}
          <Link href={"/"}>
            <img src={logo} alt={app_name} className='w-18' />
          </Link>
        </>
    );
}
