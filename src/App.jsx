import { Routes, Route } from "react-router-dom"
import StudentList from "./components/StudentList"
import CreateStudent from "./components/CreateStudent"
import EditStudent from "./components/EditStudent"

function App() {
  return (

    <div>
      <Routes>
        <Route path="/" element={<StudentList/>} />
        <Route path="/create-student" element= {<CreateStudent/>}/>
        <Route path="/edit-student/:id" element= {<EditStudent/>}/>
      </Routes>



    </div>
  )
}

export default App