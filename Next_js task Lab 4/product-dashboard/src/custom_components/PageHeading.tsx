

interface pageHeadingProp {
    eyebrow: string,
    title: string,
}

export default function PageHeading({ eyebrow, title }: pageHeadingProp) {
    return (
        <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand dark:text-blue-400">{eyebrow}</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">{title}</h1>
        </div>
    )
}