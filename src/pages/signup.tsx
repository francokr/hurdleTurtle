import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { cn } from "cn"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const inputClassName =
    "min-h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground "

export default function SignUp() {
    const [message, setMessage] = useState("")
    const [passwordError, setPasswordError] = useState("")

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const form = event.currentTarget
        const password = form.elements.namedItem("password") as HTMLInputElement
        const confirmation = form.elements.namedItem("confirmation") as HTMLInputElement

        setMessage("")
        if (password.value !== confirmation.value) {
            setPasswordError("Passwords do not match.")
            confirmation.focus()
            return
        }

        setPasswordError("")
        form.reset()
        setMessage("Mock complete. No account was created. Your details were not saved or sent.")
    }

    return (
        <main id="main-content" tabIndex={-1} lang="en" className="flex flex-col items-center px-6 py-16">
            <h1 className="mb-4 text-5xl font-bold text-heading">Sign Up</h1>
            <p id="signup-notice" className="mb-10 max-w-md text-center">
                Demo only. Use example details to try this form.
                No account will be created and no data will be sent.
            </p>

            <Card className="w-full max-w-md">
                <CardContent>
                    <form
                        onSubmit={handleSubmit}
                        onChange={() => {
                            setMessage("")
                            setPasswordError("")
                        }}
                        aria-describedby="signup-notice"
                        className="flex flex-col gap-6"
                    >
                        <div className="space-y-2">
                            <label htmlFor="signup-email" className="block font-medium">Email</label>
                            <input id="signup-email" name="email" type="email" autoComplete="username" required className={inputClassName} />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="signup-password" className="block font-medium">Password</label>
                            <input id="signup-password" name="password" type="password" autoComplete="new-password" required className={inputClassName} />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="signup-confirmation" className="block font-medium">Retype password</label>
                            <input
                                id="signup-confirmation"
                                name="confirmation"
                                type="password"
                                autoComplete="new-password"
                                required
                                aria-invalid={Boolean(passwordError)}
                                aria-describedby={passwordError ? "password-error" : undefined}
                                className={inputClassName}
                            />
                            {passwordError && <p id="password-error" role="alert">{passwordError}</p>}
                        </div>
                        <div className="mt-4 grid grid-cols-2 items-end gap-3">
                            <Button type="submit" className="h-auto min-h-12 rounded-md whitespace-normal">
                                Sign Up
                            </Button>
                            <div className="space-y-2">
                                <p id="login-hint" className="text-center text-xs">Already have an account?</p>
                                <Link
                                    to="/login"
                                    aria-describedby="login-hint"
                                    className={cn(buttonVariants(), "h-auto min-h-12 w-full rounded-md whitespace-normal")}
                                >
                                    Log In
                                </Link>
                            </div>
                        </div>
                        <p role="status" className="text-center">{message}</p>
                    </form>
                </CardContent>
            </Card>
        </main>
    )
}
