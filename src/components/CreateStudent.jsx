import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function CreateStudent() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [grade, setGrade] = useState('');

  const navigate = useNavigate();

  // Converted from async/await to standard Promises
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop the browser's default page reload immediately

    fetch("https://django-react-integration.onrender.com/api/students/", {
      method: 'POST',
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
          throw new Error('Failed to create student profile');
        }
        // Redirect the user only after the server successfully creates the record
        navigate('/');
      })
      .catch((error) => {
        console.error('Error creating student:', error);
        alert('Could not add student. Please check your network connection.');
      });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Add Student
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
          Add
        </button>
      </form>
    </div>
  );
}

export default CreateStudent;
