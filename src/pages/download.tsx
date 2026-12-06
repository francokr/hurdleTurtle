import { useState } from "react"
import { Smartphone, Download as DownloadIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Download() {

    const [message, setMessage] = useState("")

    return (
        <main id="main-content" tabIndex={-1} lang="en" className="flex flex-col items-center px-6 py-16">

            <h1 className="mb-4 text-5xl font-bold text-heading">
                Download
            </h1>

            <p className="mb-10 text-lg text-center">
                Get HurdleTurtle on your smartphone.
            </p>

            <div className="flex flex-wrap justify-center gap-18">

                {/* iOS Download */}
                <Button
                    className="h-auto min-h-16 w-40 text-lg"
                    onClick={() => setMessage(
                        "The iOS app is not yet available."
                    )}
                >
                    <Smartphone className="size-6" />
                    for iOS
                </Button>

                {/* Android Download */}
                <Button
                    className="h-auto min-h-16 w-58 text-lg"
                    onClick={() => setMessage(
                        "The Android app is not yet available."
                    )}
                >
                    <DownloadIcon className="size-6" />
                    for Android
                </Button>

            </div>

            <p className="mt-6 text-center" role="status">
                {message}
            </p>

        </main>
    )
}
