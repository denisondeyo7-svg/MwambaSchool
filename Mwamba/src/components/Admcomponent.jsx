import { Link } from "react-router-dom";
import Nav from "../components/Navbar1";
function Admcomponent() {
    return (
        <div className="Admision-container">
            <Nav/>
            <br /><br /><br />
            <h1 className="animate">Admissions</h1>
            
            <div className="admission-wrapper">
                    <h2 className="den">Admissions at Mwamba Senior School</h2>
                <div className="adm-card">
                    <h1>Better school for your child</h1>
                    <p>We welcome enquiries from parents and guardians looking for a supportive learning environment for their children. RCEA Mwamba offers CBC education from Grade 10 to Grade 12. Contact our admissions team to discuss placement, requirements and the next steps.</p>
                    <div className="btns">
                        <a href="tel:+254722438587"id="enquirybtn">Enquire About Admissions</a>
                        <Link to="/Contact"id="callbtn">Contact the school</Link>
                    </div>
                </div>
<br /><br />
                <div className="fees">
                    <h1>Fees and payment</h1>

                    <div className="fee-card">
                        <p>School fees vary by class and may change over time. For the latest confirmed fee structure, please contact the school office before making any payment.</p>
                    </div>
                </div>
<br /><br />
                <div className="admision-wrapper1">
                <div className="adm-content">
                    
                    <h1>Visit or contact the school</h1>
                    <p>Contact the school office to arrange a visit, confirm admission requirements or request the latest fee information.</p>
    <br /><br />
                    <div className="adm-actions">
                        
                        
                        <a href="tel:+254722438587"id="enquirybtn"><i className="fas fa-phone"></i>254722438587</a>
                        <a id="callbtn"href="https://wa.me/254722438587?text=Hello%20RCEA%20Mwamba%20senior%20School%2C%20I%20would%20like%20to%20make%20an%20enquiry."target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"></i>Whatsapp</a>
                        <a href="mailto:mwambasecsch@gmail.com"target="_blank"id="callbtn"><i className="fa-regular fa-envelope"></i>Email</a>
                        
                    </div>
                    <br /><br />
                    <p>Mwamba market ,200 metres off Eldoret - Malaba highway , Kenya</p>
                <br />
                </div>
            </div>
            </div>
            <br /><br /><br /><br />
        </div>
    );
}

export default Admcomponent;