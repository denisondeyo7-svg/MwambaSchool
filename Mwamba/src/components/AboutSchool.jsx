
function AboutSchool() {

    const contents=[
        {no:"1",title:"Our Mission ",i:"fas fa-user-shield" ,p:"To identify the potential in our learners and develop them into independent and useful members of the society ."},
        {no:"2",title:"Our Vision ",i:"fas fa-eye" ,p:"To produce an all-round person who is able to perform well academically, socially and spiritually as she/he faces challenges in the present society."},
        {no:"3",title:"Our Motto ",i:"fa-regular fa-heart", p:"Arise and Shine."},

    ];


    const values =[
        {num:"1",val:"Discipline", i:"fas fa-bullseye",message:"We train learners to be self-controlled , respectful and responsible in and out of class ."},
        {num:"2",val:"Hardwork", i:"fas fa-briefcase",message:"We believe success comes through effort ,focus and never giving up ."},
        {num:"3",val:"Commitment", i:"fa-solid fa-handshake",message:"We stay committed to learning ,to duty and to one another  ."},
        {num:"4",val:"Teamwork", i:"fas fa-users",message:" We learn , play and grow together ,supporting each other ."},
        {num:"5",val:"God Fearing", i:"fas fa-hand-holding-heart",message:" We grow in faith ,good character and reverence for God ."},
        {num:"6",val:"Coherence", i:"fa fa-puzzle-piece",message:"We speak one language of unity , order and shared purpose."},
    ]
    return(
        <div className="aboutpage">
            <br /> <br />
            <h1 className="animate">About <span className='dams'>RCEA</span></h1>

            <div className="about_page_wrapper">
                <h2><span className="den">Mwamba Senior School</span> </h2>
                <div className="location-card">
                    <i className="fas fa-map-marker-alt"></i>
                    <h2>Location</h2>
                    <p>RCEA Mwamba Senior School is located at Mwamba Market, approximately 200 metres off the Eldoret–Malaba Highway, Kenya.</p>

                    <br />
                    
                </div>
<h2 className="den">Pathways</h2>
                <div className="location-card2">
                                
                    <div className="sub-card">
                        <p>1</p>
                        <small className="path">Science Technology Engineering Mathematics</small>
                    </div>

                    <div className="sub-card">
                        <p>2</p>
                        <small className="path">Social Sciences</small>
                    </div>

                    <div className="sub-card">
                        <p>3</p>
                        <small className="path">Arts</small>
                    </div>

                    <div className="sub-card">
                        <p>4</p>
                        <small className="path">Sport Sciences</small>
                    </div>


                    <br />
                    
                </div>

<br />
<h2 className="den">Future is Here</h2>
                <div className="cards-container">
                    {contents.map((content)=>(
                        <div className="school-card"key={content.no}>
                            <i className={content.i}></i>
                            <h2>{content.title}</h2>
                            <p>{content.p}</p>
                        </div>
                    ))}
                </div>

                <br />

                <div className="about-value">
                    <h2><span className="den">Core values</span></h2>
                    <h1>
                        Values that guide our school
                    </h1>
                    <br />
                    <div className="about-value-content">
                        {values.map((value)=>(
                            <div className="school-card"key={value.num}>
                                
                                    <h2><i className={value.i}></i></h2>
                                    <p className="reasonp">{value.val}</p>  
                                    <p>{value.message}</p>
                                
                            </div>
                        ))}
                    </div>
                </div>


            </div>
            <br />

            
            
        </div>
    );
}

export default AboutSchool;