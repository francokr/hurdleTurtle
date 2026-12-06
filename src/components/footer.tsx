import { Link } from "react-router-dom"

export default function Footer() {
    return (
        <footer className="bg-footer text-footer-foreground px-6 py-6">

            <nav
                aria-label="Footer navigation"
                className="flex flex-wrap justify-center gap-6"
            >
                <Link to="/about" className="underline">
                    About
                </Link>

                <Link to="/accessibility" className="underline">
                    Accessibility Statement
                </Link>

                <Link to="/contact" className="underline">
                    Contact
                </Link>

                <Link to="/impressum" className="underline">
                    Legal Notice
                </Link>

                <Link to="/credits" className="underline">
                    Media Credits
                </Link>

                <Link to="/privacy" className="underline">
                    Privacy Policy
                </Link>

                <Link to="/sitemap" className="underline">
                    Sitemap
                </Link>
            </nav>

            <p className="mt-4 text-center text-sm">
                © 2026 HurdleTurtle
            </p>

        </footer>
    )
}
