import { IconNode,Settings2,Settings2Icon,ShoppingBag } from 'lucide-react'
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
    ]
  return {
    adminLinks
  }
}
