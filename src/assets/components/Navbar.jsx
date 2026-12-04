export default function Navbar(){

    return(
        <>
         <header class=" py-[18.5px]">
        <div className=" flex justify-between items-center ">
            <div className=" block md:hidden">
                <a href="#">
                    <img src="src\assests\icons\menu.svg" alt="menu"/>
                </a>
            </div>
            

            
            <nav>
                <ul className=" gap-4 md:gap-8 hidden md:flex">
                    <li>
                        <a href="#" >SHOP</a>
                    </li>
                    <li>
                        <a href="#">COFFEE</a>
                    </li>
                    <li>
                        <a href="#">COFFEE MACHINES</a>
                    </li>
                    <li>
                        <a href="#" >EQUIPMENT</a>
                    </li>
                    <li>
                        <a href="#">OFFERS</a>
                    </li>
                    <li>
                        <a href="#">ABOUT</a>
                    </li>
                </ul>

            </nav>

            
        </div>
    </header>

        </>
    )

}

