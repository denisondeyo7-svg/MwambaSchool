
import { useState } from 'react';

function Attendance() {

    const [records, setRecords] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        fname: '',
        lname: '',
        grade: 'Grade 10',
        stream: 'West',
        date: '',
        timeIn: '',
        timeOut: ''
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
            fname: '',
            lname: '',
            grade: 'Grade 10',
            stream: 'West',
            date: '',
            timeIn: '',
            timeOut: ''
        });

        setShowForm(false);
    }

    return (
        <section className="students-page">

            <br /><br /><br />

            <div className="page-heading">
                <div>
                    <h2>Teachers' Attendance</h2>
                    <p>Manage teachers' daily attendance records.</p>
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

                    <h3>Record Teacher Attendance</h3>

                    <div className="student-form-grid">

                        <input
                            type="text"
                            name="fname"
                            placeholder="First Name"
                            value={form.fname}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="lname"
                            placeholder="Last Name"
                            value={form.lname}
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
                        >
                            <option value="West">West</option>
                            <option value="East">East</option>
                        </select>
                        <label htmlFor="Date">Date</label>
                        <input
                            type="date"
                            id='date'
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            required
                        />
                        <label htmlFor="time_in">Time in</label>

                        <input
                            type="time"
                            name="timeIn"
                            id='time_in'
                            value={form.timeIn}
                            onChange={handleChange}
                            required
                        />
                        <label htmlFor="time">Time out</label>
                        <input
                            type="time"
                            id='timeout'
                            name="timeOut"
                            value={form.timeOut}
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
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Grade</th>
                            <th>Stream</th>
                            <th>Date</th>
                            <th>Time In</th>
                            <th>Time Out</th>
                        </tr>
                    </thead>

                    <tbody>

                        {records.map(record => (
                            <tr key={record.id}>
                                <td>{record.fname}</td>
                                <td>{record.lname}</td>
                                <td>{record.grade}</td>
                                <td>{record.stream}</td>
                                <td>{record.date}</td>
                                <td>{record.timeIn}</td>
                                <td>{record.timeOut || '-'}</td>
                            </tr>
                        ))}

                        {records.length === 0 && (
                            <tr>
                                <td colSpan="7" className="empty-students">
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

export default Attendance;
