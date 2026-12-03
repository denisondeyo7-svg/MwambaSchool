import p1 from '../assets/InnovationSTEM.webp'
import p2 from '../assets/students.webp'
import p3 from '../assets/gc.webp'
import { Link } from 'react-router-dom';
function Why() {

    const reasons=[
        {number:"1",image:p1,i:"fas fa-flask",title:"Innovation & STEM",more:"Students are involved into participation of different co-curricular activities"},
        {number:"2",image:p2,i:"fas fa-cross",title:"Religion",more:"We grow in faith ,good character and reverence for God ."},
        {number:"3",image:p3,i:"fas fa-graduation-cap",title:"Guiding & Counselling",more:"We practise democracy through selection of different student leaders in a peaceful way."}
        
    ];
    return (
        <div className='why'>
            <br />
            <h1>Beyond the <span className='dams'>classroom</span></h1>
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
                <br />
                <Link to="/SchoolLife"id='Explore'>Explore School Life    <i className='fas fa-arrow-right'></i></Link>
            <br />
        </div>
    );
}

export default Why;