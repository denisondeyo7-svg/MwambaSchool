import {Link} from 'react-router-dom'
function AdmComponet() {
    return (
        <div className="admision">
            <div className="admision-wrapper">
                <div className="adm-content">
                    
                    <h1>Learn more about RCEA</h1>
                    <p>Explore our learning programme, meet the team, or contact the school office for admissions information.</p>
    <br /><br />
                    <div className="adm-actions">
                        <Link to="/Admissions" id="enquirybtn">Enquire About Admission</Link>
                        <Link to="/Team" id="callbtn">Meet Our Team</Link>
                    </div>
                <br />
                </div>
            </div>
        </div>
    );
}

export default AdmComponet;