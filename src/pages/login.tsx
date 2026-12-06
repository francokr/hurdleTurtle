import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const inputClassName =
    "min-h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground "

export default function Login() {
    const [message, setMessage] = useState("")

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        event.currentTarget.reset()
        setMessage("Mock complete. You have not been logged in. Your details were not saved or sent.")
    }

    return (
        <main id="main-content" tabIndex={-1} lang="en" className="flex flex-col items-center px-6 py-16">
            <h1 className="mb-4 text-5xl font-bold text-heading">Log In</h1>
            <p id="login-notice" className="mb-10 max-w-md text-center">
                Demo only. Use example details to try this form.
                No login will take place and no data will be sent.
            </p>

            <Card className="w-full max-w-md">
                <CardContent>
                    <form
                        onSubmit={handleSubmit}
                        onChange={() => setMessage("")}
                        aria-describedby="login-notice"
                        className="flex flex-col gap-6"
                    >
                        <div className="space-y-2">
                            <label htmlFor="login-email" className="block font-medium">Email</label>
                            <input id="login-email" name="email" type="email" autoComplete="username" required className={inputClassName} />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="login-password" className="block font-medium">Password</label>
                            <input id="login-password" name="password" type="password" autoComplete="current-password" required className={inputClassName} />
                        </div>
                        <Button type="submit" className="mt-4 h-auto min-h-12 w-full rounded-md whitespace-normal">
                            Log In
                        </Button>
                        <p role="status" className="text-center">{message}</p>
                    </form>
                </CardContent>
            </Card>
        </main>
    )
}
