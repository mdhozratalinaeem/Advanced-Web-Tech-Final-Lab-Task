import axios from "axios"

export function getErrorMessages(error: unknown): string[] {
    if (axios.isAxiosError(error)) {
        if (error.response == undefined) {
            return ["Cannot connect to the server. Is the backend running on port 4000?"]
        }
        const message = error.response.data?.message
        if (Array.isArray(message)) {
            return message
        }
        if (typeof message === "string") {
            return [message]
        }
    }
    return ["Something went wrong"]
}