export default function Contact() {

    return (
        <>
            <section className=" text-[#2c3e50] bg-white flex flex-col gap-7 justify-center  items-center py-16">



                <h2 className="uppercase md:text-5xl text-4xl font-bold">
                    contact me
                </h2>

                <div className="my-6  gap-4">
                    <form className="flex flex-col items-center justify-center gap-5">
                        <input className="px-10 text-3xl    " id="name" type="text" placeholder="Full name"></input>
                        <input className="px-10 text-3xl  " id="name" type="text" placeholder="Email address"></input>
                        <input className="px-10 text-3xl   " id="name" type="text" placeholder="Phone number"></input>
                        <input className="px-10 text-3xl  " id="name" type="text" placeholder="Message"></input>

                    </form>
                    
                </div>
            </section>

        </>
    )

}