import { Check, ChevronDown } from "lucide-react"

import {
    Card,
    CardHeader,
    CardContent,
} from "@/components/ui/card"

import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
} from "@/components/ui/collapsible"

export default function Pricing() {

    const features = [
        "Access to all features",
        "Unlimited usage",
        "Regular updates",
        "Customer support",
    ]

    return (
        <main id="main-content" tabIndex={-1} lang="en" className="flex flex-col items-center px-6 py-16">

            <h1 className="mb-10 text-5xl font-bold text-heading">
                Pricing
            </h1>

            <Card className="w-full max-w-md bg-cream text-dark-brown">

                <CardHeader className="text-center">

                    <h2 className="text-2xl font-semibold">
                        HurdleTurtle Premium
                    </h2>

                    <p className="text-4xl font-bold">
                        €6.79
                        <span className="text-base font-normal">
                            / month
                        </span>
                    </p>

                </CardHeader>

                <CardContent>

                    {/* Main information */}
                    <ul className="space-y-4">

                        {features.map((feature) => (
                            <li
                                key={feature}
                                className="flex items-center gap-3"
                            >
                                <Check
                                    className="size-5 shrink-0"
                                    aria-hidden="true"
                                />
                                {feature}
                            </li>
                        ))}

                    </ul>

                    {/* Additional information */}
                    <Collapsible className="group mt-6">

                        <CollapsibleTrigger
                            className="flex w-full cursor-pointer
                                       items-center justify-center
                                       gap-2 rounded-md border-t py-4
                                       font-medium hover:underline
                                       "
                        >
                            Additional information

                            <ChevronDown
                                aria-hidden="true"
                                className="size-5"
                            />

                        </CollapsibleTrigger>

                        <CollapsibleContent className="space-y-4 pt-2">

                            <p>
                                Cancel your subscription at any time.
                            </p>

                            <p>
                                All future updates are included.
                            </p>

                            <p>
                                Access from supported devices.
                            </p>

                        </CollapsibleContent>

                    </Collapsible>

                </CardContent>

            </Card>

        </main>
    )
}
