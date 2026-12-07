import p1 from '../assets/InnovationSTEM.webp'
import p2 from '../assets/env.webp'
import p3 from '../assets/gc.webp'
import p4 from '../assets/WhatsApp Image 2026-11-29 at 22.28.41.jpeg'
import p5 from '../assets/administration.webp'
import p6 from '../assets/teachers.webp'

function Updatecomponent() {
    const reasons=[
            {number:"1",image:p1,more:"STEM students at Masinde Muliro University of Science and Technology (MMUST) at the STEM conference."},
            {number:"2",image:p2,more:"Principal , Teachers and students conserving the environment by planting trees"},
            {number:"3",image:p3,more:"Guiding and counselling teacher with g&c students"},
            {number:"4",image:p4,more:"Form fours in class during the rehearsal day ."},
            {number:"5",image:p5,more:"Mwamba School's administration block front view"},
            {number:"6",image:p6,more:"Teaching Staffs at mwamba senior secondary school ."},
            
        ];
    
    return (
        
        <div className="gallery-page">
            <br /><br />
            <h1 className="animate">News & <span className="dams"> Updates</span></h1>
            <div className="gallery-container">
                <h2 className="den">Get informed of our latest news</h2>

                <div className="gallery-cards">
                    {reasons.map((reason)=>(
                        <div className="why-cards"key={reason.number}>
                            <div className="why-image">
                                <img src={reason.image} alt="School gallery - Mwamba senior secondary" />
                            </div>
                            <div className="why-content">
                                
                                <p className='reasonp'></p>
                                <p>{reason.more}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <br /><br />
        </div>
        
    );
}

export default Updatecomponent;