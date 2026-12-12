
import { useState } from 'react';

function Students() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [grade, setGrade] = useState('All');

    const [form, setForm] = useState({
        admission: '',
        firstname: '',
        lastname: '',
        gender: '',
        dob: '',
        grade: 'Grade 10',
        path: 'STEM',
        guardian: '',
        phone: ''
    });

    const [showForm, setShowForm] = useState(false);

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function registerStudent(e) {
        e.preventDefault();

        setStudents([...students, {
            ...form,
            id: Date.now()
        }]);

        setForm({
            admission: '',
            firstname: '',
            lastname: '',
            gender: '',
            grade: 'Grade 10',
            path: 'STEM',
            guardian: '',
            phone: ''
        });

        setShowForm(false);
    }

    const filteredStudents = students.filter(student => {
        const matchesSearch =
            `${student.firstname} ${student.lastname} ${student.admission}`
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesGrade =
            grade === 'All' || student.grade === grade;

        return matchesSearch && matchesGrade;
    });

    return (
        <section className="students-page">

            <br /><br /><br />
            <div className="page-heading">

                <div>
                    <h2>Student Management</h2>
                    <p>Register and manage school students.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => setShowForm(!showForm)}
                >
                    <i className="fa-solid fa-plus"></i>
                    Register Student
                </button>
            </div>

            {showForm && (
                <form className="student-form" onSubmit={registerStudent}>

                    <h3>Register New Student</h3>

                    <div className="student-form-grid">

                        <input
                            name="admission"
                            placeholder="Admission Number"
                            value={form.admission}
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
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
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

                        <select
                            name="path"
                            value={form.path}
                            onChange={handleChange}
                        >
                            <option>STEM</option>
                            <option>Social Science</option>
                            
                        </select>

                        <input
                            name="guardian"
                            placeholder="Parent / Guardian Name"
                            value={form.guardian}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="phone"
                            placeholder="Guardian Phone"
                            value={form.phone}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button type="submit" className="primary-btn">
                        Save Student
                    </button>

                </form>
            )}

            <div className="student-filters">

                <input
                    type="search"
                    placeholder="Search student..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={grade}
                    onChange={e => setGrade(e.target.value)}
                >
                    <option>All</option>
                    <option>Grade 10</option>
                    <option>Grade 11</option>
                    <option>Grade 12</option>
                </select>

            </div>

            <div className="student-table-wrapper">

                <table className="student-table">

                    <thead>
                        <tr>
                            <th>Admission No.</th>
                            <th>Student Name</th>
                            <th>Gender</th>
                            <th>Grade</th>
                            <th>Guardian</th>
                            <th>Phone</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredStudents.map(student => (
                            <tr key={student.id}>
                                <td>{student.admission}</td>
                                <td>{student.firstname} {student.lastname}</td>
                                <td>{student.gender}</td>
                                <td>{student.grade}</td>
                                <td>{student.guardian}</td>
                                <td>{student.phone}</td>
                            </tr>
                        ))}

                        {filteredStudents.length === 0 && (
                            <tr>
                                <td colSpan="6" className="empty-students">
                                    No students found.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </section>
    );
}

export default Students;
