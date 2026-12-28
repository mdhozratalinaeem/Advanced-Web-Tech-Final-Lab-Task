import PageHeading from "@/custom_components/PageHeading"

export default function About() {
    return (
        <div className="mx-auto max-w-2xl">
            <PageHeading eyebrow="About the project" title="About"></PageHeading>

            <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-700 dark:bg-stone-800">
                <p className="text-lg text-stone-700 dark:text-stone-200">This is a Product Inventory dashboard built with the Next.js App Router. It shows products, their stock and details.</p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-dashed border-stone-200 pt-6 sm:grid-cols-2 dark:border-stone-700">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">Name</p>
                        <p className="mt-1 font-semibold">Md Hozrat Ali Naeem</p>
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">ID</p>
                        <p className="mt-1 font-semibold">23-54595-3</p>
                    </div>
                </div>
            </div>
        </div>
    )
}