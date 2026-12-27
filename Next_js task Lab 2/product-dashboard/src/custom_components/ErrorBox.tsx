

interface errorBoxProp {
    messages: string[],
}

export default function ErrorBox({ messages }: errorBoxProp) {
    return (
        <>
            {
                (messages.length > 0) ? (
                    <div className="myErrorBox">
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