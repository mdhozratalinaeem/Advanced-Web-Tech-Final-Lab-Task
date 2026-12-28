

interface errorBoxProp {
    messages: string[],
}

export default function ErrorBox({ messages }: errorBoxProp) {
    return (
        <>
            {
                (messages.length > 0) ? (
                    <div role="alert" className="my-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/60 dark:text-red-300">
                        <p className="mb-1 font-bold">Something went wrong:</p>
                        {
                            messages.map((m, index) => (
                                <p key={index}>• {m}</p>
                            ))
                        }
                    </div>
                ) : (<></>)
            }
        </>
    )
}