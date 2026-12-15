export default function Navbar() {

    return (

        <>
            <header className=" fixed top-0 inset-x-0 z-50 text-white font-bold uppercase px-10 flex items-center justify-between bg-[#2c3e50] h-20">

                

                <a className=" md:text-[28px] text-[20px]  leading-10.5 hover:text-[#1ABC9C]" href="#">Start Bootstrap</a>



                <navUl className="text-[16px]">
                    <ul className=" gap-4 py-3 md:gap-8  hidden md:flex">
                        <li>
                            <a href="#" className="hover:text-[#1ABC9C]" >portfolio</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-[#1ABC9C]">about</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-[#1ABC9C]">contact</a>
                        </li>

                    </ul>

                </navUl>

                <div className=" block md:hidden">
                    <button className=" font-light flex bg-[#1ABC9C] rounded-lg py-1 px-2"
                    type="button"
                    >
                        <spa className="mx-1 py-1" >MENU</spa>
                        <svg className="h-4 w-4 translate-y-2"  viewBox="0 0 448 512" fill="currentColor">
                            <path d="M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z" />
                        </svg>

                    </button>

                </div>



            </header>



        </>
    )

}

