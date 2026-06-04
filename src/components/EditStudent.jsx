import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';


function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [grade, setGrade] = useState('');

  // 1. Initial Fetch (Promises pattern with error handling)
  useEffect(() => {
    fetch(`https://django-react-integration.onrender.com/api/students/${id}/`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch student data');
        }
        return response.json();
      })
      .then((data) => {
        setName(data.name);
        setEmail(data.email);
        setAge(data.age);
        setGrade(data.grade);
      })
      .catch((error) => {
        console.error('Error loading student:', error);
      });
  }, [id]);

  // 2. Form Submission (Converted from async/await to Promises)
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop default browser refresh immediately

    fetch(`https://django-react-integration.onrender.com/api/students/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        age,
        grade,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to update student data');
        }
        // Redirect only after a successful server response
        navigate('/');
      })
      .catch((error) => {
        console.error('Error updating student:', error);
        alert('Could not update student details. Please try again.');
      });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Edit Student
      </h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="block mb-2 p-2 border"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="block mb-2 p-2 border"
        />

        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Age"
          className="block mb-2 p-2 border"
        />

        <input
          type="text"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          placeholder="Grade"
          className="block mb-2 p-2 border"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white"
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default EditStudent;
