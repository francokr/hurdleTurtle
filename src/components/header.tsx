import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="w-full bg-header text-header-foreground">

      
    <div className="grid grid-cols-[auto_1fr_auto]
                items-center gap-3 px-6 py-3 min-h-30">
        {/* Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="header-navigation"
        >
          {menuOpen
    ? <X className="size-6" />
    : <Menu className="size-6" />}
        </Button>

        {/* Company Name */}
        {!menuOpen && (
          <Link
            to="/"
            className="font-brand text-3xl font-normal sm:text-4xl lg:text-6xl"
          >
            HurdleTurtle
          </Link>
        )}

        {/* Navigation */}
        <nav
          id="header-navigation"
          aria-label="Main navigation"
          className={menuOpen
            ? "col-span-3 row-start-3 flex flex-wrap gap-6 text-xl sm:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1"
            : "hidden"}
        >
          <Link to="/pricing"
            className="hover:underline"
            onClick={() => setMenuOpen(false)}>
                Pricing
            </Link>

          <Link to="/features" className="hover:underline" onClick={() => setMenuOpen(false)}>
            Features
          </Link>

          <Link to="/download" className="hover:underline" onClick={() => setMenuOpen(false)}>
            Download
          </Link>
        </nav>

        {/* Account navigation */}
        <div className="col-span-3 row-start-2 flex flex-wrap justify-end gap-3 sm:col-span-1 sm:col-start-3 sm:row-start-1">
        <Link
          to="/signup"
          onClick={() => setMenuOpen(false)}
          className="rounded-md
                     bg-primary px-4 py-2 text-sm font-medium
                     text-primary-foreground
                     hover:bg-primary/90
                     "
        >
          Sign Up
        </Link>
        </div>

      </div>
    </header>
  )
}
