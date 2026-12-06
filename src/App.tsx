import { useEffect, useRef } from "react"
import { HashRouter, Routes, Route, Navigate, useLocation } from "react-router-dom"

import Header from "./components/header"
import Footer from "./components/footer"

import Home from "./pages/home"
import Pricing from "./pages/pricing"
import Features from "./pages/features"
import Download from "./pages/download"
import SignUp from "./pages/signup"
import Login from "./pages/login"
import Sitemap from "./pages/sitemap"
import { About, AccessibilityStatement, LegalNotice, MediaCredits, PrivacyPolicy, Contact } from "./pages/footer-pages"

const pageTitles: Record<string, string> = {
    "/": "Home",
    "/pricing": "Pricing",
    "/features": "Features",
    "/download": "Download",
    "/signup": "Sign Up",
    "/login": "Log In",
    "/about": "About",
    "/accessibility": "Accessibility Statement",
    "/impressum": "Legal Notice",
    "/credits": "Media Credits",
    "/privacy": "Privacy Policy",
    "/contact": "Contact",
    "/sitemap": "Sitemap",
}

function PageNavigation() {
    const { pathname } = useLocation()
    const previousPath = useRef(pathname)

    useEffect(() => {
        const path = pathname.replace(/\/+$/, "").toLowerCase() || "/"
        const title = pageTitles[path]
        document.title = title ? `${title} – HurdleTurtle` : "HurdleTurtle"

        // Client-side navigation must restart the tab order before the skip link.
        // Hash changes from the skip link itself must keep focus on the main content.
        if (previousPath.current !== pathname) {
            document.getElementById("page-start")?.focus({ preventScroll: true })
            window.scrollTo(0, 0)
            previousPath.current = pathname
        }
    }, [pathname])

    return null
}

function App() {
    return (
        <HashRouter>
            <PageNavigation />
            <div id="page-start" tabIndex={-1} className="outline-none">
            <a
                href="#main-content"
                onClick={(event) => {
                    event.preventDefault()
                    const main = document.getElementById("main-content")
                    main?.focus({ preventScroll: true })
                    main?.scrollIntoView()
                }}
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-3 focus:text-foreground"
            >
                Skip to content
            </a>

            <div className="flex min-h-dvh flex-col">

                <Header />

                <div className="grid flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/pricing" element={<Pricing />} />
                        <Route path="/features" element={<Features />} />
                        <Route path="/download" element={<Download />} />
                        <Route path="/signup" element={<SignUp />} />
                        <Route path="/signin" element={<Navigate to="/signup" replace />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/accessibility" element={<AccessibilityStatement />} />
                        <Route path="/impressum" element={<LegalNotice />} />
                        <Route path="/credits" element={<MediaCredits />} />
                        <Route path="/privacy" element={<PrivacyPolicy />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/sitemap" element={<Sitemap />} />
                    </Routes>
                </div>

                <Footer />

            </div>

            </div>
        </HashRouter>
    )
}

export default App
