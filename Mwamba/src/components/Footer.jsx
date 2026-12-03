import logo from '../assets/school_crest_enhanced.webp'
function Footer() {
    return (
        <footer>
<br /><br />
            
            <div className="mainfooter">
                <div className="footer-mission">
                    <div className="header-logo">
                        <div className="header-content-logo">
                            <img src={logo} alt="logo" />
                        </div>
    
                        <div className="header-school-name">
                            <p className='name-of-school'>RCEA</p>
                            <small>Arise and Shine</small>
                        </div>
                    </div>
                        <p>Home where discipline builds character, and hard work builds futures .</p>
                </div>
                <div className="footer-mission">
                    <h2>Explore</h2>
                    <a href="">About RCEA</a>
                    <a href="">Team</a>
                    <a href="">School life</a>
                </div>

                <div className="footer-mission">
                    <h2>Get in Touch</h2>
                    <a href="">Admissions</a>
                    <a href="">Finance</a>
                    <a href="">News</a>
                </div>

                <div className="footer-mission">
                    <h2>Contact</h2>
                    <p><i className="fas fa-map-marker-alt"></i> Mwamba market ,200 metres off Eldoret - Malaba highway</p><br />
                    <p><i className="fas fa-phone"></i><a href="tel:+254722438587">254722438587</a> <br /><a href="tel:+254143407447">254143407447</a></p><br />
                    <p><i className="fa-regular fa-envelope"></i> <a href="mailto:mwambasecsch@gmail.com">mwambasecsch@gmail.com</a></p>
                    
                </div>

                                
            </div>

            <div className="sub-footer">
                <small>©2026 Mwamba Sec School</small><br />
                <small>Developed By <a href="https://denovatech.wuaze.com"target="_blank">Denis</a></small>
            </div>
            
        </footer>
    );
}

export default Footer;