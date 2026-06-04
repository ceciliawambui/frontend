import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

function StudentList() {
    const [students, setStudents] = useState([])

    // useEffect(() => {
    //     fetch('http://127.0.0.1:8000/api/students/')
    //         .then(response => response.json())
    //         .then(data => {
    //             setStudents(data);
    //         })
    //         .catch(error => console.error('Error fetching data:', error)); 
    // }, []);
    const fetchStudents = () => {
        fetch('https://django-react-integration.onrender.com/api/students/')
            .then(response => response.json())
            .then(data => {
                setStudents(data);
            })
            .catch(error => console.error('Error fetching data:', error));
    }
    useEffect(() => {
        fetchStudents();

    }, []);
    const deleteStudent = (id) => {
        fetch(`https://django-react-integration.onrender.com/api/students/${id}/`, {
            method: 'DELETE',
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to delete student');
                }
                // Refresh the list after a successful deletion
                fetchStudents();
            })
            .catch((error) => {
                console.error('Error deleting student:', error);
            });
    };


    return (
        <div>
            <h1 className="text-5xl text-center mt-8 text-blue-800">Students Data</h1>

            <Link to="create-student">
                <button>Add Student</button>
            </Link>
            <ul>
                {students.map((student) => (
                    <li key={student.id} >
                        {student.name} - {student.age} - {student.email} - {student.grade}
                        <Link to={`/edit-student/${student.id}`}>
                            <button>Edit</button>
                        </Link>

                        <button onClick={() => deleteStudent(student.id)}>Delete</button>
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default StudentList