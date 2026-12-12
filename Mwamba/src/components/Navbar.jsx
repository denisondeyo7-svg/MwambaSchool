import logo from '../assets/school_crest_enhanced.webp'
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
function Nav() {
    const [activeLink] = useState(true);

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
                    <NavLink to="/" end>
                        {activeLink ? "Home" : ""}
                    </NavLink>

                    <NavLink to="/About">
                        {activeLink ? "About" : ""}
                    </NavLink>

                    <NavLink to="/SchoolLife">
                        {activeLink ? "Life" : ""}
                    </NavLink>

                    <NavLink to="/Admissions">
                        {activeLink ? "Admission" : ""}
                    </NavLink>

                    <NavLink to="/Updates">
                        {activeLink ? "Updates" : ""}
                    </NavLink>

                    <NavLink to="/Team">
                        {activeLink ? "Team" : ""}
                    </NavLink>

                    <NavLink to="/Gallery">
                        {activeLink ? "Gallery" : ""}
                    </NavLink>

                    <NavLink to="/Contact">
                        {activeLink ? "Contact" : ""}
                    </NavLink>
                    <NavLink to="/Teachers">
                        {activeLink ? "Teachers" : ""}
                    </NavLink>

                    <NavLink to="/Admin">
                        Portal<i className="fa-solid fa-arrow-right-to-bracket"></i>
                    </NavLink>
                
                </nav>

                <div className="menubtn" onClick={()=>setopen(!isopen)}>
                    <i className={isopen ?'fas fa-x' :'fas fa-bars'}></i>


                    
                </div>
            </div>

            {isopen &&(
                <div className="menu">
                    <a href="/"onClick={()=>setopen(false)}>Home</a>
                    <Link to="/About"onClick={()=>setopen(false)}>About</Link>
                    <Link to="/SchoolLife"onClick={()=>setopen(false)}>Life</Link>
                    <Link to="/Admissions"onClick={()=>setopen(false)}>Admissions</Link>
                    <Link to="/Updates"onClick={()=>setopen(false)}>Updates</Link>
                    <Link to="/Team"onClick={()=>setopen(false)}>Team</Link>
                    <Link to="/Gallery"onClick={()=>setopen(false)}>Gallery</Link>
                    <Link to="/Contact"onClick={()=>setopen(false)}>Contact</Link>
                    <Link to="/Teachers"onClick={()=>setopen(false)}>Teachers</Link>
                    <Link to="/Login"id="portal"onClick={()=>setopen(false)}>Portal</Link>
                    <br />
                </div>
                )
            }
            
        </header>
    );
}

export default Nav;