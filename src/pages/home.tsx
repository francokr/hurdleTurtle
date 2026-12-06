function Home() {
    return (
        <main
            id="main-content"
            tabIndex={-1}
            lang="en"
            className="flex items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-12"
            // Place the animation in public/home.gif.
            style={{ backgroundImage: `url('${import.meta.env.BASE_URL}home.gif')` }}
        >
            <h1 className="max-w-5xl px-6 py-4 text-center text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
                Welcome to HurdleTurtle
            </h1>
        </main>
    )
}

export default Home
