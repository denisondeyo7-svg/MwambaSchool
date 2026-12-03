

function Schoollife() {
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
            i:"fas fa-football",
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
             <h1 className="animate"> Beyond the <span className="dams">classroom</span></h1>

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

             <br /><br /><br />
        </div>
    );
}

export default Schoollife;