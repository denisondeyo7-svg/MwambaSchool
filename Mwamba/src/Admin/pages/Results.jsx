
import { useState } from 'react';

function Results() {

    const [exams, setExams] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        name: '',
        year: '2026',
        term: 'Term 1',
        grade: 'Grade 10',
        startDate: '',
        endDate: ''
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function createExam(e) {
        e.preventDefault();

        setExams([
            ...exams,
            {
                ...form,
                id: Date.now(),
                status: 'Upcoming'
            }
        ]);

        setForm({
            name: '',
            year: '2026',
            term: 'Term 1',
            grade: 'Grade 10',
            startDate: '',
            endDate: ''
        });

        setShowForm(false);
    }

    return (
        <section className="students-page">
<br/><br/><br />
            <div className="page-heading">
                <div>
                    <h2>Examinations & Results</h2>
                    <p>Manage examinations and academic performance.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => setShowForm(!showForm)}
                >
                    <i className="fa-solid fa-plus"></i>
                    Create Examination
                </button>
            </div>

            {showForm && (
                <form className="student-form" onSubmit={createExam}>

                    <h3>Create New Examination</h3>

                    <div className="student-form-grid">

                        <input
                            name="name"
                            placeholder="Examination Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="year"
                            type="number"
                            value={form.year}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="term"
                            value={form.term}
                            onChange={handleChange}
                        >
                            <option>Term 1</option>
                            <option>Term 2</option>
                            <option>Term 3</option>
                        </select>

                        <select
                            name="grade"
                            value={form.grade}
                            onChange={handleChange}
                        >
                            <option>Grade 10</option>
                            <option>Grade 11</option>
                            <option>Grade 12</option>
                        </select>

                        <label>
                            Start Date
                            <input
                                type="date"
                                name="startDate"
                                value={form.startDate}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            End Date
                            <input
                                type="date"
                                name="endDate"
                                value={form.endDate}
                                onChange={handleChange}
                                required
                            />
                        </label>

                    </div>

                    <button type="submit" className="primary-btn">
                        Save Examination
                    </button>

                </form>
            )}

            <div className="student-table-wrapper">

                <table className="student-table">

                    <thead>
                        <tr>
                            <th>Examination</th>
                            <th>Year</th>
                            <th>Term</th>
                            <th>Grade</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        {exams.map(exam => (
                            <tr key={exam.id}>
                                <td>{exam.name}</td>
                                <td>{exam.year}</td>
                                <td>{exam.term}</td>
                                <td>{exam.grade}</td>
                                <td>{exam.startDate}</td>
                                <td>{exam.endDate}</td>
                                <td>{exam.status}</td>
                            </tr>
                        ))}

                        {exams.length === 0 && (
                            <tr>
                                <td colSpan="7" className="empty-students">
                                    No examinations created yet.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </section>
    );
}

export default Results;
