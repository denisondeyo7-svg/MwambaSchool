import logo from '../assets/logo.webp'
import { useState } from 'react';
import {Link }from 'react-router-dom'
function navbar() {

    const [isopen,setopen]=useState(false);
    return (
        <header>
            <div className="header-content">
                <Link to="/"id='home'>
                <div className="header-logo">
                    <div className="header-content-logo">
                        <img src={logo} alt="logo" />
                    </div>

                    <div className="header-school-name">
                        <p className='name-of-school'>RCEA</p>
                        <small>Arise & Shine</small>
                    </div>
                </div>
                </Link>

                <nav>
                    <a href="#Home">Home</a>
                    <a href="#About">About</a>
                    <Link to="/SchoolLife">Life</Link>
                    <a href="">Admission</a>
                    <a href="">Updates</a>
                    <a href="">Gallery</a>
                    <a href="#Contact">Contact</a>
                    <a href="">Portal</a>
                
                </nav>

                <div className="menubtn" onClick={()=>setopen(!isopen)}>
                    <i className={isopen ?'fas fa-x' :'fas fa-bars'}></i>


                    
                </div>
            </div>

            {isopen &&(
                <div className="menu">
                    <a href="#Home"onClick={()=>setopen(false)}>Home</a>
                    <a href="#About"onClick={()=>setopen(false)}>About</a>
                    <Link to="/SchoolLife"onClick={()=>setopen(false)}>Life</Link>
                    <a href="">Admission</a>
                    <a href="">Updates</a>
                    <a href="">Gallery</a>
                    <a href="#Contact"onClick={()=>setopen(false)}>Contact</a>
                    <button id="portal">Portal <i className='fas fa-arrow-right'></i> </button>
                    <br />
                </div>)
            }
            
        </header>
    );
}

export default navbar;