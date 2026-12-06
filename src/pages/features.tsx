import {
    GraphRing,
    Sparkles,
    UserGroup,
    Check
} from "lucide-react"

import {
    Card,
    CardHeader,
    CardContent,
} from "@/components/ui/card"

export default function Features() {

    const features = [
        {
            title: "Connect your devices",
            description: "Track your stats in one app",
            icon: GraphRing,
            items: [
                "connect to 1337 supported devices",
                "Track your archievements",
                "App support for Apple Watch and Wear OS smart watches",
            ],
        },
        {
            title: "Personal AI-Assistant",
            description: "Understand your progress.",
            icon: Sparkles,
            items: [
                "Personal counseling",
                "Analyse your progress",
                "Find new goals",
            ],
        },
        {
            title: "Join our movement",
            description: "Gain access to an exclusive community",
            icon: UserGroup,
            items: [
                "Share your goals",
                "Post your archievements",
                "Find your friends",
            ],
        },
    ]

    return (
        <main id="main-content" tabIndex={-1} lang="en" className="flex flex-col items-center px-6 py-16">

            <h1 className="mb-4 text-5xl font-bold text-heading">
                Features
            </h1>

            <p className="mb-10 text-lg text-center">
                Discover what HurdleTurtle has to offer.
            </p>

            <div className="grid w-full max-w-6xl
                            grid-cols-1 gap-6 md:grid-cols-3">

                {features.map((feature) => (

                    <Card
                        key={feature.title}
                        className="h-full bg-cream text-dark-brown"
                    >

                        <CardHeader className="items-center text-center">

                            <feature.icon
                                className="mb-4 size-12"
                                aria-hidden="true"
                            />

                            <h2 className="text-2xl font-semibold">
                                {feature.title}
                            </h2>

                            <p>
                                {feature.description}
                            </p>

                        </CardHeader>

                        <CardContent>

                            <ul className="space-y-4">

                                {feature.items.map((item) => (

                                    <li
                                        key={item}
                                        className="flex items-center gap-3"
                                    >

                                        <Check
                                            className="size-5 shrink-0"
                                            aria-hidden="true"
                                        />

                                        {item}

                                    </li>

                                ))}

                            </ul>

                        </CardContent>

                    </Card>

                ))}

            </div>

        </main>
    )
}
