

function Reasons() {
    const whys=[
        
        {number:"1",i:"fas fa-user-shield",title:"Character and discipline",more:"Daily routines and clear expectations help learners grow in responsibility, respect and confidence."},
        {number:"2",i:"fas fa-book",title:"CBC learning ",more:"Learners build strong foundations through structured lessons, practical activities and ongoing support."},
        {number:"3",i:"fas fa-volleyball",title:"Sports and co-curricular activities",more:"Learners have opportunities to explore talents beyond the classroom through sport, clubs and creative activities."},
        {number:"4",i:"fa-regular fa-heart",title:"Partnership between parents and teachers",more:"Families and staff work together to support each child's progress and wellbeing."},
    ]
    return (
        <div className="reasons">
            <h2 className="about-headline">Why Families Choose <span className="dams">Mwamba</span></h2>
            
            <div className="reasons-card-container">
                {whys.map((reason)=>(
                    <div className="reasons-card"key={reason.number}>
                        <div className="icon-card">
                            <i className={reason.i}></i>
                        </div>
                        <p className="reasonp">{reason.title}</p>
                        <p>{reason.more}</p>
                    
                    </div>
                ))}

            </div>
        </div>
    );
}

export default Reasons;