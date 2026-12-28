

export default function SkeletonGrid() {
    const cards = [1, 2, 3, 4, 5, 6]

    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {
                cards.map((c) => (
                    <div key={c} className="animate-pulse rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-700 dark:bg-stone-800">
                        <div className="h-3 w-24 rounded bg-stone-200 dark:bg-stone-700"></div>
                        <div className="mt-4 h-5 w-3/4 rounded bg-stone-200 dark:bg-stone-700"></div>
                        <div className="mt-3 h-3 w-full rounded bg-stone-200 dark:bg-stone-700"></div>
                        <div className="mt-2 h-3 w-2/3 rounded bg-stone-200 dark:bg-stone-700"></div>
                        <div className="mt-6 h-7 w-20 rounded bg-stone-200 dark:bg-stone-700"></div>
                        <div className="mt-4 h-9 w-full rounded-full bg-stone-200 dark:bg-stone-700"></div>
                    </div>
                ))
            }
        </div>
    )
}