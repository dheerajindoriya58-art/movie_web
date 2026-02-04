import React, { useState } from 'react'
import { CiMenuBurger } from 'react-icons/ci';
import { RxCross1 } from 'react-icons/rx';
import { NavLink } from 'react-router-dom';

function Navbar() {

    return (

        <header className='w-full mx-auto bg-[rgba(0,0,0,0.1)]'>

            <div className='max-w-[1070px] mx-auto grid grid-cols-[20%_auto] p-[20px]'>

                <div>
                    <h1 className='text-[20px] font-bold'>MovieApp</h1>
                </div>

                <div className='flex ml-auto items-center gap-5'>

                    <ul>
                        <NavLink to="/movie">Movie</NavLink>
                    </ul>

                    <select className='bg-transparent border-2 border-white rounded p-2 cursor-pointer'>
                        <option value="">English</option>
                        <option value="">Hindi</option>
                    </select>

                    <button className='bg-red-500 text-white w-[120px] rounded p-2 text-center'>Sign in</button>
                </div>
            </div>

        </header>

    )
}

export default Navbar;
