import { Building2, IconNode,Settings2,Settings2Icon,ShoppingBag } from 'lucide-react'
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
    ]
  return {
    adminLinks
  }
}
