
import useCategoryChildren from '@/hooks/categories/use-children'
import PublicLayout from '@/layouts/public-layout'
import { Link } from '@inertiajs/react'
import {
    ArrowLeft,
    ChevronLeft,
    Grid2X2,
} from 'lucide-react'

interface CategoryChild {
    id: number
    title_ar: string
    title_en: string
    slug: string
    image: string | null
    description: string | null
}

interface Category {
    id: number
    title_ar: string
    title_en: string
    slug: string
    image: string | null
    description: string | null
    children: CategoryChild[]
}

interface Props {
    slug: string
}

export default function Children({ slug }: Props) {
    const {
        category,
        categoryLoading,
        categoryisError,
        categoryRefetch,
    } = useCategoryChildren({ slug })

    // Loading state
    if (categoryLoading) {
        return (
            <main className="min-h-screen bg-gray-50/70" dir="rtl">
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="mb-8 h-5 w-48 animate-pulse rounded bg-gray-200" />

                    <div className="mb-10 h-48 animate-pulse rounded-3xl bg-gray-200" />

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div
                                key={index}
                                className="h-56 animate-pulse rounded-2xl bg-gray-200"
                            />
                        ))}
                    </div>
                </div>
            </main>
        )
    }

    // Error state
    if (categoryisError || !category) {
        return (
            <main
                dir="rtl"
                className="flex min-h-[60vh] items-center justify-center bg-gray-50 px-4"
            >
                <div className="max-w-md text-center">
                    <h2 className="text-xl font-bold text-gray-900">
                        تعذر تحميل الأقسام
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-gray-500">
                        حدث خطأ أثناء تحميل البيانات، يرجى المحاولة مرة أخرى.
                    </p>

                    <button
                        onClick={() => categoryRefetch()}
                        className="mt-6 rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
                    >
                        إعادة المحاولة
                    </button>
                </div>
            </main>
        )
    }

    const currentCategory = category as Category
    const children = currentCategory.children ?? []

    return (
       <PublicLayout>
         <main  className="min-h-screen bg-gray-50/70">

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* Breadcrumb */}
                <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm">
                    <Link
                        href="/"
                        className="text-gray-500 transition hover:text-orange-600"
                    >
                        الرئيسية
                    </Link>

                    <ChevronLeft size={16} className="text-gray-400" />

                    <span className="font-semibold text-gray-900">
                        {currentCategory.title_ar}
                    </span>
                </nav>

                {/* Category Header */}
                <section className="relative mb-10 overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-9">

                    <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                        <div className="max-w-2xl">

                            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-2 text-xs font-bold text-orange-600">
                                <Grid2X2 size={15} />
                                تصفح الأقسام
                            </span>

                            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                                {currentCategory.title_ar}
                            </h1>

                            {currentCategory.description && (
                                <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
                                    {currentCategory.description}
                                </p>
                            )}

                            <div className="mt-5 flex items-center gap-2 text-sm text-gray-500">
                                <span className="font-bold text-orange-600">
                                    {children.length}
                                </span>

                                قسم فرعي
                            </div>

                        </div>

                        {/* Main category image or first letter */}
                        <div className="hidden h-32 w-32 shrink-0 overflow-hidden rounded-2xl bg-orange-50 sm:flex sm:items-center sm:justify-center">

                            {currentCategory.image ? (
                                <img
                                    src={currentCategory.image}
                                    alt={currentCategory.title_ar}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <span className="text-6xl font-extrabold text-orange-500">
                                    {currentCategory.title_ar?.charAt(0)}
                                </span>
                            )}

                        </div>

                    </div>

                    {/* Decorative background */}
                    <div className="pointer-events-none absolute -left-12 -top-16 h-48 w-48 rounded-full bg-orange-50/70 blur-3xl" />

                </section>

                {/* Children Categories */}
                <section>

                    <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">

                        <div>
                            <h2 className="text-xl font-extrabold text-gray-900">
                                الأقسام الفرعية
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                اختر القسم المناسب للعثور على الإعلانات التي تبحث عنها.
                            </p>
                        </div>

                        <span className="text-sm text-gray-400">
                            {children.length} قسم
                        </span>

                    </div>

                    {children.length > 0 ? (

                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">

                            {children.map((item) => (

                                <Link
                                    key={item.id}
                                    href={`/categories/${item.slug}`}
                                    className="group overflow-hidden rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg sm:p-4"
                                >

                                    {/* Image */}
                                    <div className="relative mb-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-orange-50">

                                        {item.image ? (

                                            <img
                                                src={item.image}
                                                alt={item.title_ar}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />

                                        ) : (

                                            <span className="text-5xl font-extrabold text-orange-500 transition-transform duration-300 group-hover:scale-110 sm:text-6xl">
                                                {item.title_ar?.charAt(0)}
                                            </span>

                                        )}

                                    </div>

                                    {/* Category Title */}
                                    <div className="flex items-center justify-between gap-2">

                                        <h3 className="line-clamp-2 text-sm font-bold leading-6 text-gray-800 transition-colors group-hover:text-orange-600 sm:text-base">
                                            {item.title_ar}
                                        </h3>

                                        <ArrowLeft
                                            size={18}
                                            className="shrink-0 text-gray-400 transition-all duration-300 group-hover:-translate-x-1 group-hover:text-orange-600"
                                        />

                                    </div>

                                </Link>

                            ))}

                        </div>

                    ) : (

                        /* Empty State */
                        <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">

                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
                                <Grid2X2
                                    size={30}
                                    className="text-orange-500"
                                />
                            </div>

                            <h3 className="text-lg font-bold text-gray-900">
                                لا توجد أقسام فرعية حالياً
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                لم تتم إضافة أقسام فرعية لهذا القسم حتى الآن.
                            </p>

                            <Link
                                href="/"
                                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
                            >
                                العودة للرئيسية
                                <ArrowLeft size={16} />
                            </Link>

                        </div>

                    )}

                </section>

            </div>

        </main>
       </PublicLayout>
    )
}
