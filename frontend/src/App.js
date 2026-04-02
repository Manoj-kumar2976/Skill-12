import AddStudent from "./AddStudent";
import StudentList from "./StudentList";
import "./App.css";
function App(){
  return(
    <div>
      <h1>Student Management</h1>
      <AddStudent/>
      <StudentList/>
    </div>
  );
}

export default App;