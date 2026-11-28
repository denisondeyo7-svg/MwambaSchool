import p1 from '../assets/students.jpg'

function Why() {

    const reasons=[
        {number:"1",i:"fas fa-football",title:"Games & Sports",more:"Students are involved into participation of different co-curricular activities"},
        {number:"2",i:"fas fa-cross",title:"Religion",more:"We grow in faith ,good character and reverence for God ."},
        {number:"3",i:"fas fa-graduation-cap",title:"Leadership",more:"We practise democracy through selection of different student leaders in a peaceful way."}
        
    ];
    return (
        <div className='why'>
            <h2>Life at School</h2>
            <h1>Beyond the <span className='dams'>classroom</span></h1>
            <div className="why-content-wrapper">
                
                {reasons.map((reason)=>(
                    <div className="why-cards"key={reason.number}>
                        <div className="why-image">
                            <img src={p1} alt="Students participating in games and sports" />
                        </div>
                        <div className="why-content">
                            <h2> <i className={reason.i}></i>{reason.title}</h2>
                            <p>{reason.more}</p>
                        </div>
                    </div>
                ))}
            </div>
                <button id='Explore'>Explore School Life    <i className='fas fa-arrow-right'></i></button>
            <br />
        </div>
    );
}

export default Why;