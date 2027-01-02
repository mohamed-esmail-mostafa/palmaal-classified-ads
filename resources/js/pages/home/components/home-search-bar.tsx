
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import useTranslations from '@/hooks/use-translations'
import { router } from '@inertiajs/react'
import { Search } from 'lucide-react'
import React, { useState } from 'react'

export default function HomeSearchBar() {
    const { tHome } = useTranslations()
    const [query, setQuery] = useState('')

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()

        router.get('/search', {
            q: query.trim(),
        }, {
            preserveState: false,
            preserveScroll: false,
        })
    }

    return (
        <form
            onSubmit={handleSearch}
            className="order-3 w-full md:order-2 md:max-w-md md:flex-1 lg:max-w-xl"
        >
            <div className="relative flex items-center gap-2">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        type="search"
                        placeholder={tHome('search_placeholder')}
                        aria-label={tHome('search_placeholder')}
                        className="h-10 bg-muted/40 ps-10 focus:bg-background"
                    />
                </div>

                <Button type="submit" disabled={!query.trim()}>
                    <Search className="size-4" />
                    {tHome('search')}
                </Button>
            </div>
        </form>
    )
}
