import { useState } from "react";

function Faqs() {

    const [drop,setdrop]=useState(false);

    const questions=[
        {
            no:"1",question:"1. Where is RCEA Mwamba Senior School located?",answer:"RCEA Mwamba Senior School is located at Mwamba Market, approximately 200 metres off the Eldoret–Malaba Highway, Kenya."
        
        },
        {
            no:"2",question:"2. What curriculum does the school offer?",answer:"RCEA Mwamba Senior School follows Kenya's Competency-Based Curriculum (CBC), with a focus on Senior School education."
        
        },
        {
            no:"3",question:"3. What learning pathway does the school specialise in?",answer:"The school has a focus on the STEM (Science, Technology, Engineering and Mathematics) pathway, encouraging innovation, creativity and practical problem-solving"
        
        },
        {
            no:"4",question:"4. Does the school admit students from different backgrounds?",answer:"Please contact the school administration for information about its admission policy and eligibility requirements. "
        
        },
        {
            no:"5",
            question:"5. What academic programmes does the school offer?",
            answer:"You can contact our management directly to enquire about available rooms and make arrangements for accommodation."
        },

        {
            no:"6",
            question:"6. Does the school have co-curricular activities?",
            answer:"Yes! The school offers co-curricular activities that help learners develop their talents, build confidence, improve teamwork and grow beyond the classroom."
        },
        {
            no:"7",
            question:"7. How can I get information about school fees?",
            answer:"For accurate information about fees, payment procedures and other charges, please contact the school administration."
        },
        
        {
            no:"8",
            question:"9. How can I contact RCEA Mwamba Senior School?",
            answer:"You can reach the school through the official contact details provided on this website for enquiries, admissions and general assistance."
        }
        
    ]
    return (
        <div className="faqs">
            <h2>Frequently Asked <span className="dams">Questions</span></h2>
            
            <div className="faqs-container">
                {questions.map((query) => (
                    <div className="faqs-card" key={query.no}>

                        <p onClick={() => setdrop(
                            drop === query.no ? null : query.no
                        )}>
                            {query.question}

                            <i className={drop ? "fas fa-angle-up":"fas fa-angle-down"}></i>
                        </p>

                        <br />

                        {drop === query.no && (
                            <p className="opinion">{query.answer}</p>
                        )}

                    </div>
                ))}
            </div>
            <br />
        </div>
    );
}

export default Faqs;