
import { useState } from 'react';

function Classes() {

    const [classes, setClasses] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState('');

    const [form, setForm] = useState({
        grade: 'Grade 10',
        stream: '',
        classTeacher: '',
        staffnumber: ''
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function addClass(e) {
        e.preventDefault();

        setClasses([
            ...classes,
            { ...form, id: Date.now() }
        ]);

        setForm({
            grade: 'Grade 10',
            stream: '',
            classTeacher: '',
            staffnumber: ''
        });

        setShowForm(false);
    }

    const filteredClasses = classes.filter(item =>
    `${item.grade} ${item.stream} ${item.classTeacher} ${item.staffnumber}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    return (
        <section className="students-page">
<br/><br/><br />
            <div className="page-heading">
                <div>
                    <h2>Class Management</h2>
                    <p>Create and manage school classes.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => setShowForm(!showForm)}
                >
                    <i className="fa-solid fa-plus"></i>
                    Add Class
                </button>
            </div>

            {showForm && (
                <form className="student-form" onSubmit={addClass}>

                    <h3>Create New Class</h3>

                    <div className="student-form-grid">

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
                            placeholder="Stream e.g East, West, North"
                            value={form.stream}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="classTeacher"
                            placeholder="Class Teacher Name"
                            value={form.classTeacher}
                            onChange={handleChange}
                        />

                        <input
                            name="staffnumber"
                            placeholder="Staff No"
                            value={form.staffnumber}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button type="submit" className="primary-btn">
                        Save Class
                    </button>

                </form>
            )}

            <div className="student-filters">
                <input
                    type="search"
                    placeholder="Search classes..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <div className="student-table-wrapper">

                <table className="student-table">

                    <thead>
                        <tr>
                            <th>Grade</th>
                            <th>Stream</th>
                            <th>Class Teacher</th>
                            <th>Staff No.</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredClasses.map(item => (
                            <tr key={item.id}>
                                <td>{item.grade}</td>
                                <td>{item.stream}</td>
                                <td>{item.classTeacher || 'Not Assigned'}</td>
                                <td>{item.staffnumber || '-'}</td>
                            </tr>
                        ))}

                        {filteredClasses.length === 0 && (
                            <tr>
                                <td colSpan="4" className="empty-students">
                                    No classes created yet.
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </div>

        </section>
    );
}

export default Classes;
