import p1 from '../assets/InnovationSTEM.webp'
import p2 from '../assets/students.webp'
import p3 from '../assets/gc.webp'
import p4 from '../assets/env.webp'
import p5 from '../assets/WhatsApp Image 2026-11-28 at 20.31.22 (1).jpeg'
import p6 from '../assets/WhatsApp Image 2026-11-29 at 22.28.41.jpeg'


function Schoollife() {

    const reasons=[
        {number:"1",image:p1,i:"fas fa-flask",title:"Innovation & STEM",more:"Students are involved into participation of different co-curricular activities"},
        {number:"2",image:p2,i:"fas fa-cross",title:"Religion",more:"We grow in faith ,good character and reverence for God ."},
        {number:"3",image:p3,i:"fas fa-graduation-cap",title:"Guiding & Counselling",more:"We practise democracy through selection of different student leaders in a peaceful way."},
        {number:"4",image:p4,i:"fas fa-droplet",title:"Environment Conservation",more:"We encourage environmental conservation for a better tomorrow."},
        {number:"5",image:p5,i:"fas fa-user-tie",title:"Leadership",more:"Taking initiative, guiding others, and shaping a positive community."},
        {number:"6",image:p6,i:"fas fa-bullseye",title:"Debate and public speaking",more:"Learners practise confidence, critical thinking and communication."},
        
    ];

    const activities=[
        {
            no:"1",
            i:"fas fa-user-shield",
            title:"Debate and public speaking",
            p:"Learners practise confidence, critical thinking and communication.",
            
        },

        {
            no:"2",
            i:"fas fa-flask",
            title:"Science and innovation",
            p:"Practical exploration that supports curiosity and problem-solving.",
            
        },

        {
            no:"3",
            i:"fas fa-palette",
            title:"Fine Arts ",
            p:"Opportunities for learners to express ideas through art and craft.",
            
        },

        {
            no:"4",
            i:"fas fa-music",
            title:"Music and drama ",
            p:"Creative performance through song, drama and school events.",
            
        },

        {
            no:"5",
            i:"fas fa-volleyball",
            title:"Games and Sports",
            p:"Teamwork, fitness and discipline through sport.",
            
        },

        {
            no:"6",
            i:"fas fa-user-tie",
            title:"Leadership",
            p:" Taking initiative, guiding others, and shaping a positive school community through everyday actions rather than just holding an official title.⁠",
            
        }
    ]
    return (
        <div className="life">
            <br />
             <h1 className="animate"> Beyond  <span className="dams">classroom</span></h1>

             <div className="life-container">
                
<p>Sport, clubs, creative activities and school events give learners space to build confidence, teamwork and character</p>
                <h2>Clubs and activities</h2>
                <div className="life-cards">
                    {activities.map((activity)=>(
                        <div className="life-card"key={activity.no}>
                            <i className={activity.i}></i>
                            <h2>{activity.title}</h2>
                            <p>{activity.p}</p>
                        </div>
                    ))}
                </div>
             </div>
<br />

            <div className="gallery">
                <h1>Have a <span className="dams"> View</span></h1>

                <div className="why-content-wrapper">
                
                {reasons.map((reason)=>(
                    <div className="why-cards"key={reason.number}>
                        <div className="why-image">
                            <img src={reason.image} alt="School life in Mwamba senior secondary" />
                        </div>
                        <div className="why-content">
                            <br />
                            <p className='reasonp'> <i className={reason.i}></i>{reason.title}</p>
                            <p>{reason.more}</p>
                        </div>
                    </div>
                ))}
            </div>
            </div>
             <br /><br /><br />
        </div>
    );
}

export default Schoollife;