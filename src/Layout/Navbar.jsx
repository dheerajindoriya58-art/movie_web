import React, { useState } from 'react'
import { CiMenuBurger } from 'react-icons/ci';
import { RxCross1 } from 'react-icons/rx';
import { NavLink } from 'react-router-dom';

function Navbar() {
    const [menu, setMenu] = useState(false);

    const handleMenu = () => {
        setMenu(!menu);
    }

    return (
        <header>
            <div className='container grid grid-2'>

                <div className="logo">
                    <h1>navbar</h1>
                </div>

                <nav className={menu ? "mobile" : "web"}>
                    <ul>
                        
                        <NavLink to="/"><a href="">Home</a></NavLink>
                        <NavLink to="/about"><a href="">About</a></NavLink>
                        <NavLink to="/movie"><a href="">Movie</a></NavLink>
                    </ul>
                </nav>

                <div onClick={handleMenu}>
                    <button className='menu'>{menu ? <RxCross1 /> : <CiMenuBurger />}</button>
                </div>

            </div>
        </header>
    )
}

export default Navbar;
