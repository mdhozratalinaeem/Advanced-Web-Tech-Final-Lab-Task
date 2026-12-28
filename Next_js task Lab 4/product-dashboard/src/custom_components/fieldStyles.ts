export function hasFieldError(errorMessages: string[], field: string) {
    return errorMessages.some((m) => m.toLowerCase().startsWith(field.toLowerCase()))
}

export function inputClass(isInvalid: boolean) {
    const base = "w-full rounded-lg border bg-white px-3 py-2 text-stone-900 placeholder-stone-400 transition focus:outline-none focus:ring-2 dark:bg-stone-900 dark:text-stone-100 dark:placeholder-stone-500"
    return (isInvalid == true)
        ? (`${base} border-red-500 focus:border-red-500 focus:ring-red-500/40`)
        : (`${base} border-stone-300 hover:border-stone-400 focus:border-brand focus:ring-brand/30 dark:border-stone-600 dark:hover:border-stone-500`)
}

export const labelClass = "mb-1 block text-sm font-semibold text-stone-700 dark:text-stone-300"