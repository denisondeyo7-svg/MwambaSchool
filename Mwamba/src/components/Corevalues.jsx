
function Corevalues() {

    const values =[
        {num:"1",val:"Discipline", i:"fas fa-bullseye",message:"We train learners to be self-controlled , respectful and responsible in and out of class ."},
        {num:"2",val:"Hardwork", i:"fas fa-briefcase",message:"We believe success comes through effort ,focus and never giving up ."},
        {num:"3",val:"Commitment", i:"fa-solid fa-handshake",message:"We stay committed to learning ,to duty and to one another  ."},
        {num:"4",val:"Teamwork", i:"fas fa-users",message:" We learn , play and grow together ,supporting each other ."},
        {num:"5",val:"God Fearing", i:"fas fa-hand-holding-heart",message:" We grow in faith ,good character and reverence for God ."},
        {num:"6",val:"Coherence", i:"fa fa-puzzle-piece",message:"We speak one language of unity , order and shared purpose."},
    ]
        return (
        <div className="values">
            <br /><br />
            <h1>Core <span className="dams">Values</span></h1>
<br /><br />
            <div className="values-wrapper">
                {values.map((value)=>(
                    <div className="value-card"key={value.num}>
                       
                            <h2 className="logo-card"><i className={value.i}></i></h2>
                            <p className="reasonp">{value.val}</p>  
                            <p>{value.message}</p>
                        
                    </div>
                ))}
            </div>
            <br /><br />
        </div>
    );
}

export default Corevalues;