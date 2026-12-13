export default function Portfolio() {

    return (
        <>
            <section className=" text-[#2c3e50] bg-white flex flex-col gap-7 justify-center  items-center py-16">



                <h2 className="uppercase md:text-5xl text-4xl font-bold">
                    portfolio
                </h2>

                <div className="my-6 flex items-center justify-center gap-4">
                    <div className="h-1 w-30 rounded bg-[#2c3e50]"></div>
                    <svg
                        className="h-8 w-8 text-[#2c3e50]"
                        aria-hidden="true"
                        viewBox="0 0 576 512"
                        fill="currentColor"
                    >
                        <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
                    </svg>
                    <div className="h-1 w-30 rounded bg-[#2c3e50]"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                    <img className="w-70 h-63 rounded-[10px]"
                        src="src\assets\cabin.webp"
                    />
                    <img className="w-70 h-63 rounded-[10px]"
                        src="src\assets\cake.webp"
                    />
                    <img className="w-70 h-63 rounded-[10px]"
                        src="src\assets\circus.webp"
                    />
                    <img className="w-70 h-63 rounded-[10px]"
                        src="src\assets\game.webp"
                    />
                    <img className="w-70 h-63 rounded-[10px]"
                        src="src\assets\safe.webp"
                    />
                    <img className="w-70 h-63 rounded-[10px]"
                        src="src\assets\submarine.webp"
                    />

                </div>
            </section>

        </>
    )

}