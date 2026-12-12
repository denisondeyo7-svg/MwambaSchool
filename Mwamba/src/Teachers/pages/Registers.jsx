
import { useState } from 'react';

function Registers() {

    const [records, setRecords] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        date: '',
        grade: 'Grade 10',
        stream: '',
        student: '',
        status: 'Present',
        
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function saveRecord(e) {
        e.preventDefault();

        setRecords([
            ...records,
            { ...form, id: Date.now() }
        ]);

        setForm({
            date: '',
            grade: 'Grade 10',
            stream: '',
            student: '',
            status: 'Present',
            
        });

        setShowForm(false);
    }

    return (
        <section className="students-page">

            <br /><br /><br />

            <div className="page-heading">
                <div>
                    <h2>School Registers</h2>
                    <p>Manage student attendance records.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => setShowForm(!showForm)}
                >
                    <i className="fa-solid fa-plus"></i>
                    {showForm ? 'Close Form' : 'Record Attendance'}
                </button>
            </div>

            {showForm && (
                <form className="student-form" onSubmit={saveRecord}>

                    <h3>Mark Student Attendance</h3>

                    <div className="student-form-grid">

                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="grade"
                            value={form.grade}
                            onChange={handleChange}
                        >
                            <option value="Grade 10">Grade 10</option>
                            <option value="Grade 11">Grade 11</option>
                            <option value="Grade 12">Grade 12</option>
                        </select>

                        <select
                            name="stream"
                            value={form.stream}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Stream</option>
                            <option value="West">West</option>
                            <option value="East">East</option>
                        </select>

                        <input
                            type="text"
                            name="student"
                            placeholder="Student Admission Number"
                            value={form.student}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                            required
                        >
                            <option value="Present">Present</option>
                            <option value="Absent">Absent</option>
                            <option value="Absent with Apology">
                                Absent with Apology
                            </option>
                        </select>

                        

                    </div>

                    <button type="submit" className="primary-btn">
                        Save Attendance
                    </button>

                </form>
            )}

            <div className="student-table-wrapper">

                <table className="student-table">

                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Grade</th>
                            <th>Stream</th>
                            <th>Admission No.</th>
                            <th>Status</th>
                            <th>Time</th>
                        </tr>
                    </thead>

                    <tbody>

                        {records.map(record => (
                            <tr key={record.id}>
                                <td>{record.date}</td>
                                <td>{record.grade}</td>
                                <td>{record.stream}</td>
                                <td>{record.student}</td>
                                <td>{record.status}</td>
                               
                            </tr>
                        ))}

                        {records.length === 0 && (
                            <tr>
                                <td colSpan="6" className="empty-students">
                                    No attendance records yet.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </section>
    );
}

export default Registers;
