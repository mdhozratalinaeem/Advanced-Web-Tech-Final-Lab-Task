interface renderInfoProp {
    label: string,
}

export default function RenderInfo({ label }: renderInfoProp) {
    const time = new Date().toLocaleTimeString()

    return (
        <div className="mb-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-700 dark:bg-stone-800">
            <p className="text-sm text-stone-500 dark:text-stone-400">{label}</p>
            <p className="mt-1 text-2xl font-bold text-brand dark:text-blue-400">{time}</p>
        </div>
    )
}