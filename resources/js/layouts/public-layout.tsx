import HomeBottomNav from '@/pages/home/components/home-bottom-nav'
import HomeHeader from '@/pages/home/components/home-header'
import React from 'react'

export default function PublicLayout({children}:{children:React.ReactNode}) {
  return (
    <div>
        <HomeHeader />
        {children}
        <HomeBottomNav />
    </div>
  )
}
