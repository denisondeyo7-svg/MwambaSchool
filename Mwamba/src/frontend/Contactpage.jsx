import Nav from "../components/Navbar1";

function Contactpage() {
    return (
        <div className="contact"id='Contact'>
            <Nav/>
            <br /><br /><br /><br />

            <h1 className="animate">Get in <span className="dams"> Touch</span> </h1>
            <br />
            
            <div className="contact-card">
                <div className="contact-card1">
                    <h2>Need a talk ? Find us through the following channels:</h2>
                    <div className="socials">
                        <div className="icon">
                            <i className="fas fa-phone"></i>

                            <div className="detail">
                               
                                <a href="tel:+254722438587">254722438587</a>
                                
                            </div>
                        </div>

                        <div className="icon">
                            <i className="fas fa-phone-volume"></i>

                            <div className="detail">
                               
                                
                                <a href="tel:+254143407447">0143407447</a>
                            </div>
                        </div>

                        <div className="icon">
                            <i className="fab fa-whatsapp"></i>

                            <div className="detail">
                                
                                <a href="https://wa.me/254722438587?text=Hello%20RCEA%20Mwamba%20senior%20School%2C%20I%20would%20like%20to%20make%20an%20enquiry."target="_blank" rel="noopener noreferrer">Whatsapp</a>
                            </div>
                        </div>

                        <div className="icon">
                            <i className="fa-regular fa-envelope"></i>

                            <div className="detail">
                                
                                <a href="mailto:mwambasecsch@gmail.com"target="_blank" rel="noopener noreferrer">mwambasecsch@gmail.com</a>
                            </div>
                        </div>

                        <div className="icon">
                            <i className="fas fa-comment-sms"></i>

                            <div className="detail">
                                
                                <a href="sms:+254722438587">SMS</a>
                            </div>
                        </div>

                        <div className="icon">
                            <i className="fas fa-location-dot"></i>

                            <div className="detail">
                               
                                
                                <p>Mwamba market ,200 metres off Eldoret - Malaba highway , Kenya</p>
                            </div>
                        </div>
                        <div className="icon">
                            <i className="fas fa-alarm-clock"></i>

                            <div className="detail">
                                
                                
                                <p>Monday to Friday: 7:00 AM - 4:30 PM</p>
                            </div>
                        </div>


                    </div>
                </div>

                <div className="contact-card2">
                    <h2>Send a message</h2>
                    <p>Share your enquiry and the school office will respond through the contact details you provide.</p>
                    <form action="">
                        
                        <div className="input">
                            <label htmlFor="Firstname">Firstname</label>
                            <input type="text"name="firstname"id="Firstname"required />
                        </div>

                        <div className="input">
                            <label htmlFor="lastname">Lastname</label>
                            <input type="text"name="lastname"id="lastname"required />
                        </div>
                        

                        <div className="input">
                            <label htmlFor="email">Email address</label>
                            <input type="email"name="email"id="email"required />
                        </div>

                        <div className="input">
                            <label htmlFor="phone">Phone number</label>
                            <input type="tel"name="phone" id="phone"required />
                        </div>

                        <div className="input">
                            <label htmlFor="message">Message</label>
                            <textarea name="message" id="message"required></textarea>
                        </div>
                        <button id="sendmessage">Send message <i className="fas fa-paper-plane"></i></button>
                    </form>
                </div>
            </div>

            <br /><br />
        </div>
    );
}

export default Contactpage;