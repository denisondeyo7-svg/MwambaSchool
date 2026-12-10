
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
        remarks: ''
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
            remarks: ''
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
                    Record Attendance
                </button>
            </div>

            {showForm && (
                <form className="student-form" onSubmit={saveRecord}>

                    <h3>Record Student Attendance</h3>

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
                            <option>Grade 10</option>
                            <option>Grade 11</option>
                            <option>Grade 12</option>
                        </select>

                        <input
                            name="stream"
                            placeholder="Class / Stream"
                            value={form.stream}
                            onChange={handleChange}
                            required
                        />

                        <input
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
                        >
                            <option>Present</option>
                            <option>Absent</option>
                            <option>Late</option>
                            <option>Excused</option>
                        </select>

                        <input
                            name="remarks"
                            placeholder="Remarks (Optional)"
                            value={form.remarks}
                            onChange={handleChange}
                        />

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
                            <th>Remarks</th>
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
                                <td>{record.remarks || '-'}</td>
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
