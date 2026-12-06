import { Link } from "react-router-dom"

const groups = [
    {
        id: "product",
        title: "Product",
        pages: [
            { path: "/", title: "Home", description: "Visit the HurdleTurtle home page." },
            { path: "/pricing", title: "Pricing", description: "View subscription pricing." },
            { path: "/features", title: "Features", description: "Explore our app's features." },
            { path: "/download", title: "Download", description: "Download our apps from official stores." },
        ],
    },
    {
        id: "account",
        title: "Account",
        pages: [
            { path: "/signup", title: "Sign Up", description: "Try the registration demo." },
            { path: "/login", title: "Log In", description: "Try the login demo." },
        ],
    },
    {
        id: "information",
        title: "Company & Information",
        pages: [
            { path: "/about", title: "About", description: "Company and brand information — placeholder." },
            { path: "/contact", title: "Contact", description: "Contact information — placeholder." },
            { path: "/impressum", title: "Legal Notice", description: "Website operator details — placeholder." },
            { path: "/credits", title: "Media Credits", description: "Media copyright notices and licenses — placeholder." },
            { path: "/privacy", title: "Privacy Policy", description: "Privacy information — placeholder." },
            { path: "/accessibility", title: "Accessibility Statement", description: "Read our accessibility statement." }
        ],
    },
]

export default function Sitemap() {
    return (
        <main id="main-content" tabIndex={-1} lang="en" className="flex flex-col items-center px-6 py-16">
            <h1 className="mb-4 text-5xl font-bold text-heading">Sitemap</h1>
            <p className="mb-10 max-w-2xl text-center">
                Find your way around HurdleTurtle. Browse all pages by topic.
            </p>
            <nav aria-label="Sitemap" className="grid w-full max-w-6xl gap-6 md:grid-cols-3">
                {groups.map((group) => (
                    <section key={group.id} aria-labelledby={`sitemap-${group.id}`} className="rounded-md bg-card p-6 text-card-foreground">
                        <h2 id={`sitemap-${group.id}`} className="mb-6 text-2xl font-semibold">
                            {group.title}
                        </h2>
                        <ul className="space-y-6">
                            {group.pages.map((page) => (
                                <li key={page.path}>
                                    <Link to={page.path} className="inline-flex min-h-6 items-center font-semibold underline underline-offset-4">
                                        {page.title}
                                    </Link>
                                    <p className="mt-1 text-sm leading-relaxed">{page.description}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </nav>
        </main>
    )
}
