import Nav from "./Navbar1";

import p1 from '../assets/principalenhanced.webp'
import p2 from '../assets/principal.jpg'
import p3 from '../assets/principal.jpg'
import p4 from '../assets/principal.jpg'
import p5 from '../assets/principal.jpg'
import p6 from '../assets/principal.jpg'

function Team() {

    const teams=[
        {number:"1",image:p1,more:"Madam Bilha Ludeki",role:"Principal"},
        {number:"2",image:p2,more:"Madam Bilha Ludeki",role:"Principal"},
        {number:"3",image:p3,more:"Madam Bilha Ludeki",role:"Principal"},
        {number:"4",image:p4,more:"Madam Bilha Ludeki",role:"Principal"},
        {number:"5",image:p5,more:"Madam Bilha Ludeki",role:"Principal"},
        {number:"6",image:p6,more:"Madam Bilha Ludeki",role:"Principal"},
        
    ];
    return (
        <div className="gallery-page">
            <Nav/>
            <br /><br /><br /><br />
            <h1 className="animate">Our <span className="dams"> Team</span></h1>
            <div className="gallery-container">
                <h2 className="den">People behind Mwamba</h2>

                <div className="gallery-cards">
                    {teams.map((team)=>(
                        <div className="why-cards"key={team.number}>
                            <div className="why-image">
                                <img src={team.image} alt="School gallery - Mwamba senior secondary" />
                            </div>
                            <div className="why-content">
                                
                                <p className='reasonp'>
                                <p>{team.more}</p>
                                <small>{team.role}</small>
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <br /><br />
        </div>
    );
}

export default Team;