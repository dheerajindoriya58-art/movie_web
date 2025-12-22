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


        <header className='max-w-full mx-auto shadow-2xl'>

            <div className='container mx-auto flex justify-between p-[20px]'>

                <div>
                    <h1 className='text-[20px] font-bold'>MovieApp</h1>
                </div>

                <div className='flex gap-4 flex-end items-center'>

                    <select className='bg-transparent border-2 border-black rounded p-2'>
                        <option value="">English</option>
                        <option value="">Hindi</option>
                    </select>

                    <button className='bg-red-500 text-white w-[120px] rounded p-2 text-center'>Sign in</button>

                </div>

                <div onClick={handleMenu}>
                    <button className='hidden'>{menu ? <RxCross1 /> : <CiMenuBurger />}</button>
                </div>

            </div>

        </header>

    )
}

export default Navbar;
