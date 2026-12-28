import PageHeading from "@/custom_components/PageHeading"

export default function Help() {
    const steps = [
        "Go to Products to see all products.",
        "Click View details on a card to see one product.",
        "Use + Add Product to create a new product.",
        "Use the 🌙 button in the navbar to switch dark mode.",
    ]

    return (
        <div className="mx-auto max-w-2xl">
            <PageHeading eyebrow="Need a hand?" title="Help"></PageHeading>

            <ol className="mt-6 space-y-3 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-700 dark:bg-stone-800">
                {
                    steps.map((s, index) => (
                        <li key={index} className="flex gap-3">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{index + 1}</span>
                            <span className="text-stone-700 dark:text-stone-200">{s}</span>
                        </li>
                    ))
                }
            </ol>
        </div>
    )
}