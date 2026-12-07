import { Link } from "react-router-dom";
function AdmisionComponet() {
    return (
        <div className="admision">
            <div className="admision-wrapper">
                <div className="adm-content">
                    <p className="adm">ADMISSIONS</p>
                    <h1>Looking for the better school for your child?</h1>
                    <p>Talk to our admissions team about placement, fees and the application process.</p>
    <br /><br />
                    <div className="adm-actions">
                        <Link to="/Admissions" id="enquirybtn">Enquire About Admission</Link>
                        <Link to="/Contact" id="callbtn">Contact the School</Link>
                    </div>
                <br />
                </div>
            </div>
        </div>
    );
}

export default AdmisionComponet;