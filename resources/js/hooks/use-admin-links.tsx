import { Axis3D, Building2, CassetteTape, IconNode,Settings2,Settings2Icon,ShoppingBag } from 'lucide-react'
import React from 'react'
import useTranslations from './use-translations'

export default function useAdminLinks() {
    const {tCommon}=useTranslations()
    const adminLinks = [
        {
            key: 'settings',
            href: '/settings/page',
            icon: Settings2,
            label:tCommon("settings")
        },
        {
            key: 'places',
            href: '/places/page',
            icon: Building2,
            label:tCommon("places")
        },
        {
            key: 'categories',
            href: '/categories/page',
            icon: CassetteTape,
            label:tCommon("categories")
        },
        {
            key: 'show-all-ads',
            href: '/admin/show/ads',
            icon: Axis3D,
            label:tCommon("show-ads")
        },
        {
            key: 'banners',
            href: '/admin/banners/page',
            icon: Axis3D,
            label:tCommon("banners")
        },
        {
            key: 'ads-purpose',
            href: '/ads/purpose/page',
            icon: Axis3D,
            label:tCommon("ads-purpose")
        },
    ]
  return {
    adminLinks
  }
}
