type PlaceholderPageProps = {
    title: string
}

function PlaceholderPage({ title }: PlaceholderPageProps) {
    return (
        <main id="main-content" tabIndex={-1} lang="en" className="flex flex-col items-center px-6 py-16">
            <h1 className="mb-6 text-center text-5xl font-bold text-heading">
                {title}
            </h1>
            <div className="w-full max-w-2xl space-y-4 rounded-md bg-card p-6 text-card-foreground">
                <p className="font-semibold">Placeholder</p>
            </div>
        </main>
    )
}

export function About() {
    return (
        <PlaceholderPage
            title="About"
        />
    )
}

export function AccessibilityStatement() {
    return (
        <main id="main-content" tabIndex={-1} lang="de" className="flex flex-col items-center px-6 py-16">

            <h1 className="mb-10 text-5xl font-bold text-heading">
                Barrierefreiheitserklärung
            </h1>

            <article className="w-full max-w-3xl rounded-xl
                                bg-cream p-6 sm:p-10
                                text-dark-brown space-y-8
                                leading-relaxed">

                <section>
                    <h2 className="mb-4 text-xl font-semibold">
                        1. Geltungsbereich und Grundlage
                    </h2>
                    <p>HurdleTurtle (Rechtsform-Placeholder) ist stehts bemüht, die Websites im Einklang mit dem Barrierefreiheitsgesetz (BaFG), BGBl. I Nr. 76/2023 barrierefrei zu gestalten.</p>
                    <p>Maßstab ist dabei die Web Content Accessibility Guidelines (WCAG) in der Konformitätsstufe AA.</p>
                </section>
                
                <section>
                    <h2 className="mb-4 text-xl font-semibold">
                        2. Beschreibung der Dienstleistung und ihrer Nutzung
                    </h2>

                    <p>
                        HurdleTurtle stellt eine Fitness-App und die dafür vorgesehenen Abonnements vor. Über die Navigation erreichen Sie Informationen zu den Funktionen („Features“), den Preisen („Pricing“) und den vorgesehenen Downloadmöglichkeiten („Download“).
                    </p><br /><p>
                        Auf der Seite „Sign Up“ können Sie sich registrieren. Dafür geben Sie Ihre E-Mail-Adresse ein, wählen ein Passwort und wiederholen dieses zur Bestätigung. Über „Log In“ gelangen Sie zu einem Formular für die Anmeldung mit E-Mail-Adresse und Passwort.
                    </p>
                </section>

                <section>
                    <h2 className="mb-4 text-xl font-semibold">
                        3. Maßnahmen zur Barrierefreiheit
                    </h2>

                    <p>
                        Folgende Maßnahemen sollen eine barrierefrei Nutzung dieser Website ermöglichen:
                        </p><br /><p>
                        Ein „Skip to content“-Link ermöglicht es Tastaturnutzenden, die Navigation zu überspringen und zum Hauptinhalt zu gelangen.
                        Bedientelemente haben einen grünen Fokusring.
                        Alle Unterseiten dieser Website haben einen passenden Seitentitel und sind über die Sitemap als zusätzlichen Zugangsweg erreichbar.
                        Alle Formularfelder sind sichtbar beschriftet und Pflichteingaben und Eingabefehler werden durch Hinweise kenntlich gemacht. 
                        Für normale Texte, die Beschrifung von Buttons und Links wird mindestens ein 4,5:1 Kontrast verwendet. Für Überschriften, Icons und Eingabefeldrahmen wird mindestens ein 3:1 Kontrast verwendet. Für Fokusring wird ebenfalls mindestens ein 3:1 Kontrast verwendet.
                    </p>
                </section>
                
                <section>
                    <h2 className="mb-4 text-xl font-semibold">
                        4. Prüfstand und Grenzen der Bwertung
                    </h2>

                    <p>Die gesamte Website und alle ihre Unterseiten wurden im Rahmen einer Selbsteinschätzung geprüft und erfüllten dabei die Erfolgskriterien der WCAG 2.2 der Konformitätsstufe AA</p>
                    <br/> 
                    <p>Im Rahmen dieser Prüfung wurde sowohl mit dem Werkzeug WAVE, als auch manuell getestet.</p>
                    <br/>
                    <p>Abschluss der Prüfung: 6.12.2026</p>
                </section>

                <section>
                    <h2 className="mb-4 text-xl font-semibold">
                        5. Weitere Prüfungen
                    </h2>

                    <p>Im Fall einer Veränderung an Inhalten oder Funktionen wird die Barrierefreiheit der betroffenen Elemente erneut geprüft.
                        Ebenso werden gemeldete Barrierene, nachdem sie dokumentiert und behoben worden sind, nochmals geprüft. Dementsprechend wird die Information zur Barrierefreiheit aktualisiert.
                    </p>
                </section>

                <section>
                    <h2 className="mb-4 text-xl font-semibold">
                        6. Kontakt und Rückmeldung
                    </h2>

                    <p>
                        Sind Sie auf eine Barrier auf unserer Website gestoßen? Bitte melden Sie sich bei uns: 
                    </p>
                    <br/>
                    <p>Franco Krawinkler</p> 
                    <p>Email:{" "}
                        <a href="mailto:e12416782@student.tuwien.ac.at?subject=HurdleTurtle%20-%20Feedback%20regarding%20Accessibility"
                        className="underline underline-offset-4">
                        e12416782@student.tuwien.ac.at
                    </a>
                    <p>Telefon:{" "}
                        <a href="tel:+43123456789" className="underline underline-offset-4">
                            +43 420 6767
                    </a>
                    </p>
                    </p>
                    <br/>
                    <p>Bitte nennen Sie uns die betroffene Seite und erklären Sie welche Funktion oder Information nicht für Sie zugänglich ist.</p>
                    
                
                </section>

            </article>

        </main>
    )
}

export function LegalNotice() {
    return (
        <PlaceholderPage
            title="Legal Notice"
        />
    )
}

export function MediaCredits() {
    return (
         <main id="main-content" tabIndex={-1} lang="de" className="flex flex-col items-center px-6 py-16">

            <h1 className="mb-10 text-5xl font-bold text-heading">
                Urheberrechtshinweise
            </h1>
            
            <article className="w-full max-w-3xl rounded-xl
                                bg-cream p-6 sm:p-10
                                text-dark-brown space-y-8
                                leading-relaxed">

                <section>
                        <h2 className="mb-4 text-xl font-semibold"> Homepage-Video</h2>
                        <p>Medium: Hintergrund gif, home.gif, Pexel-ID 5319351<br/>
                           Urheber: cottonbro studio <br/> 
                           Quelle:{" "} <a href="https://www.pexels.com/de-de/video/gesund-stadt-strasse-joggen-5319351" className="underline underline-offset-4">Originalvideo auf Pexels</a><br/>
                           Lizenz: {" "} <a href="https://www.pexels.com/de-DE/lizenz/" className="underline underline-offset-4">Pexels-Lizenz</a><br/> 
                           Bearbeitung: in GIF umgewandelt, Auflösung, Farbanzahl und Bildrate für die Website reduziert
                        </p> 
                </section>

                <section>
                    <h2 className="mb-4 text-xl font-semibold">Lucide-Icons</h2>
                    <p>
                        Medium: Icons für Navigation, Funktionen, Preise und Downloads <br/>
                        Urheber: Lucide Icons and Contributors, © 2026; Cole Bemis, © 2013–heute<br/>
                        Quelle:{" "} <a href="https://lucide.dev/" className="underline underline-offset-4">Lucide Icons</a><br/>
                        Lizenz:{" "} <a href="https://lucide.dev/license" className="underline underline-offset-4">ISC-Lizenz und MIT-Lizenz</a><br/>
                        Bearbeitung: Darstellung in Größe und Farbe angepasst
                    </p>
                </section>

                <section> 
                        <p>
                            <h2 className="mb-4 text-xl font-semibold">Racing Sans One</h2>
                            Schriftart: Racing Sans One <br/>
                            Urheber: Pablo Impallari und Rodrigo Fuenzalida, © 2012 <br/>
                            Quelle:{" "} <a href="https://fonts.google.com/specimen/Racing+Sans+One" className="underline underline-offset-4">Google Fonts - Racing Sans One</a><br/>
                            Lizenz:{" "} <a href="https://openfontlicense.org/open-font-license-official-text/" className="underline underline-offset-4"> SIL Open Font License Version 1.1</a><br/>
                            Bearbeitung: keine
                        </p>
                </section>

                <section>
                    <h2 className="mb-4 text-xl font-semibold">Inter Variable</h2>
                    <p>
                        Schriftart: Inter Variable <br/>
                        Urheber: The Inter Project Authors, © 2016 <br/>
                        Quelle:{" "} <a href="https://github.com/rsms/inter" className="underline underline-offset-4">Inter - offizielles Projekt</a><br/>
                        Lizenz:{" "} <a href="https://github.com/rsms/inter/blob/master/LICENSE.txt" className="underline underline-offset-4">SIL Open Font License Version 1.1</a><br/>
                        Bearbeitung: keine
                    </p>
                </section>


            </article>

        </main>
    )
}

export function PrivacyPolicy() {
    return (
        <PlaceholderPage
            title="Privacy Policy"
        />
    )
}

export function Contact() {
    return (
        <PlaceholderPage
            title="Contact"
        />
    )
}
