import logo from '../assets/school_crest_enhanced.webp'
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
                    <Link to="/About">About</Link>
                    <Link to="/SchoolLife">Life</Link>
                    <Link to="/Admissions">Admissions</Link>
                    <Link to="/Updates">Updates</Link>
                    <Link to="/Team">Team</Link>
                    <Link to="/Gallery">Gallery</Link>
                    <Link to="/Contact">Contact</Link>
                    <Link to="/Login">Portal</Link>
                
                </nav>

                <div className="menubtn" onClick={()=>setopen(!isopen)}>
                    <i className={isopen ?'fas fa-x' :'fas fa-bars'}></i>


                    
                </div>
            </div>

            {isopen &&(
                <div className="menu">
                    <a href="#Home"onClick={()=>setopen(false)}>Home</a>
                    <Link to="/About"onClick={()=>setopen(false)}>About</Link>
                    <Link to="/SchoolLife"onClick={()=>setopen(false)}>Life</Link>
                    <Link to="/Admissions"onClick={()=>setopen(false)}>Admissions</Link>
                    <Link to="/Updates"onClick={()=>setopen(false)}>Updates</Link>
                    <Link to="/Team"onClick={()=>setopen(false)}>Team</Link>
                    <Link to="/Gallery"onClick={()=>setopen(false)}>Gallery</Link>
                    
                    <Link to="/Contact"onClick={()=>setopen(false)}>Contact</Link>
                    <Link to="/Login" id="portal"onClick={()=>setopen(false)}>Portal</Link>
                    <br />
                </div>)
            }
            
        </header>
    );
}

export default navbar;