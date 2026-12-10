
import { useState } from 'react';

function Teachers() {

    const [teachers, setTeachers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState('');

    const [form, setForm] = useState({
        staffNo: '',
        firstname: '',
        lastname: '',
        gender: '',
        email: '',
        phone: '',
        subject: '',
        grade: 'Grade 10'
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function registerTeacher(e) {
        e.preventDefault();

        setTeachers([
            ...teachers,
            { ...form, id: Date.now(), status: 'Active' }
        ]);

        setForm({
            staffNo: '',
            firstname: '',
            lastname: '',
            gender: '',
            email: '',
            phone: '',
            subject: '',
            grade: 'Grade 10'
        });

        setShowForm(false);
    }

    const filteredTeachers = teachers.filter(teacher =>
        `${teacher.firstname} ${teacher.lastname} ${teacher.staffNo}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    return (
        <section className="students-page">
<br /><br /><br />
            <div className="page-heading">
            
                <div>
                    <h2>Teacher Management</h2>
                    <p>Register and manage school teaching staff.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => setShowForm(!showForm)}
                >
                    <i className="fa-solid fa-plus"></i>
                    Register Teacher
                </button>
            </div>

            {showForm && (
                <form className="student-form" onSubmit={registerTeacher}>

                    <h3>Register New Teacher</h3>

                    <div className="student-form-grid">

                        <input
                            name="staffNo"
                            placeholder="Staff Number"
                            value={form.staffNo}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="firstname"
                            placeholder="First Name"
                            value={form.firstname}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="lastname"
                            placeholder="Last Name"
                            value={form.lastname}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                        </select>

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="phone"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="subject"
                            placeholder="Teaching Subject"
                            value={form.subject}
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
                            <option>All Grades</option>
                        </select>

                    </div>

                    <button className="primary-btn" type="submit">
                        Save Teacher
                    </button>

                </form>
            )}

            <div className="student-filters">
                <input
                    type="search"
                    placeholder="Search by name or staff number..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <div className="student-table-wrapper">

                <table className="student-table">

                    <thead>
                        <tr>
                            <th>Staff No.</th>
                            <th>Teacher Name</th>
                            <th>Gender</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Subject</th>
                            <th>Grade</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredTeachers.map(teacher => (
                            <tr key={teacher.id}>
                                <td>{teacher.staffNo}</td>
                                <td>{teacher.firstname} {teacher.lastname}</td>
                                <td>{teacher.gender}</td>
                                <td>{teacher.email}</td>
                                <td>{teacher.phone}</td>
                                <td>{teacher.subject}</td>
                                <td>{teacher.grade}</td>
                                <td>{teacher.status}</td>
                            </tr>
                        ))}

                        {filteredTeachers.length === 0 && (
                            <tr>
                                <td colSpan="8" className="empty-students">
                                    No teachers found.
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </div>

        </section>
    );
}

export default Teachers;
