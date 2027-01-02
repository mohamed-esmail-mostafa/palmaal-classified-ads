
import useTranslations from '@/hooks/use-translations';
import useAds from '@/hooks/ads/use-ads';
import AdCard from '@/components/ad-card/ad-card';
import { Ad } from '@/types/ad';
import AdsLoading from '@/components/ad-card/ads-loading';
import AdsError from '@/components/ad-card/ads-error';
import NoAds from '@/components/ad-card/no-ads';




export default function HomeAdsSection() {
    const { tHome } = useTranslations();
    const {ads,adsError,adsIsError,adsIsLoading,adsRefetch}=useAds()

    return (
        <div id="ads-section" className="space-y-8">
            {/* Featured Ads Spotlight */}
           

            {/* Main Ads Grid */}
            <section className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-foreground">
                            {tHome('ads_title')}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            {tHome('ads_subtitle')}
                        </p>
                    </div>

                   
                </div>

                {adsIsLoading ? (
                    <AdsLoading />
                ) : adsIsError ? (
                    <AdsError />
                ) : ads.length === 0 ? (
                   <NoAds />
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {ads?.data?.map((ad:Ad) => (
                           <AdCard key={ad.id} ad={ad} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
