

function History() {

    const contents=[
        {number:"1",i:"fas fa-map-marker-alt",title:"Location",p:"Mwamba market ,200 metres off Eldoret - Malaba highway , Kenya"},
        {number:"2",i:"fas fa-alarm-clock",title:"School hours",p:"Monday to Friday: 7:00 AM - 4:30 PM"},
        {number:"3",i:"fas fa-calendar-check",title:"Established",p:"2014"},
        {number:"4",i:"fas fa-trophy",title:"Years of Excellence",p:"12"}
    ]

    const stats=[
        {no:"1",i:"fas fa-chalkboard-user",title:"Students",p:"150 +"},
        {no:"2",i:"fas fa-user-tie",title:"Teachers",p:"12 +"},
        {no:"3",i:"fas fa-building-columns",title:"Classess",p:"12"},
        {no:"4",i:"fas fa-hammer",title:"Staff Members",p:"8"}
    ]
    return (
        <div className="history">
<br /><br />
            <div className="history-cards">
                {contents.map((content)=>(                
                    <div className="history-card"key={content.number}>
                        <div className="card-icon">
                            <i className={content.i}></i>
                            
                        </div>

                        <div className="history-card-content">
                            <small>{content.title}</small>
                            <p>{content.p}</p>
                        </div>
                    </div>
                ))}
            </div>


            <div className="history-cards1">
                {stats.map((stat)=>(                
                    <div className="history-card"key={stat.no}>
                        <div className="card-icon">
                            <i className={stat.i}></i>
                            
                        </div>

                        <div className="history-card-content">
                            <h2>{stat.p}</h2>
                            <small>{stat.title}</small>
                        </div>
                    </div>
                ))}
            </div>
            <br />
        </div>
    );
}

export default History;