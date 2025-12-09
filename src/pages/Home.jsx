import React from 'react'
import { NavLink } from 'react-router-dom';

function Home() {
    return (

        <div className='home-page'>
            <div className="home-content">
                <h1>Avengers Endgame</h1>
                <p>
                    After the devastating events of Avengers: Infinity War, the universe is in ruins.
                </p>

                <NavLink to="/movie">
                    <button >
                        Watch Now
                    </button>
                </NavLink>

            </div>

        </div>
    )
}

export default Home;
