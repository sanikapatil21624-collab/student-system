import Header from "./Components/Header";
import StudentCard from "./Components/StudentCard";
import Footer from "./Components/Footer";
import "./App.css";
import students from "./data/students";
import { useState } from "react";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);

  const[search, setSearch] = useState("");

  const[showform,setShowForm] = useState(false);

  const[studentList,setStudentList] = useState(students);

  const[editStudent,setEditStudent] = useState(null);
  

  const[name,setName] = useState("");
  const[age,setAge] = useState("");
  const[course,setCourse] = useState("");
  const[email,setEmail] = useState("");
  const[mob, setMob] = useState("");
  const[city,setCity] = useState("");
  const[img,setImg] = useState("");


  // const filteredStudents = students.filter((student) =>{
  //   return student.name.toLowerCase().includes(search.toLowerCase());
  // });

  const filteredStudent = studentList.filter((student) =>{
    return (student.name || "").toLowerCase().includes(search.toLowerCase());
  });

  const handleView = (id) => {
    console.log("Clicked Student Id:", id);
    console.log("All Students:", students)

    const  foundStudent = students.find((item) => item.id === id);

    // console.log("Selected Student:", student);

    setSelectedStudent(foundStudent);
  };

  const handleEdit = (id) => {
    const student = studentList.find((item) => item.id
    ===id);
    setEditStudent(student);
  }

  const handleUpdateStudent = () => {
    const updatedStudents = studentList .map((student) => {
      if(student.id === editStudent.id){
        return editStudent;
      }
       return student; 
    });
    setStudentList(updatedStudents);
    setEditStudent(null);

    alert("Student Update Successfully");
  };


  const handleDelete = (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (confirmDelete) {
    const updatedStudents = studentList.filter(
      (student) => student.id !== id
    );

    setStudentList(updatedStudents);

    // Close profile if deleted student was selected
    if (selectedStudent && selectedStudent.id === id) {
      setSelectedStudent(null);
    }

    alert("Student deleted successfully");
  }
};

  const handleClose = () => {
    setSelectedStudent(null);
  };

  const handleAddStudent = () =>{
    const newStudent ={
      id: Date.now,
      name: name,
      age: age,
      course: course,
      email: email,
      mob: mob,
      city: city,
      image: img ? URL.createObjectURL(img):"/image/images.jpg"
    };

    setStudentList([...studentList,newStudent]);
    setName("");
    setAge("");
    setCourse("");
    setEmail("");
    setMob("");
    setCity("");
    setImg("");
    
    
    setShowForm(false);
  }

  return (
    <div>
      <Header />

      <h2>Student System</h2>
      <p>Welcome to our student system</p>

      {/* <button onClick={() => setShowForm(!showform)}>Add New Student</button> */}
      <button onClick={() =>{console.log("add student"); setShowForm(true)}}>add new student</button>


      {showform && (
        <div className="student-form">
          <h2>Add New Student</h2>
          <input type="text"
          placeholder="enter student name" value={name} onChange={(e) => setName(e.target.value)}/><br></br>

          <input type="number" placeholder="enter student age" value={age} onChange={(e) => setAge(e.target.value)}/><br></br>

          <input type="text" placeholder="enter student course" value={course} onChange={(e) => setCourse(e.target.value)}/><br></br>

          <input type="email" placeholder="enter student email" value={email} onChange={(e) => setEmail(e.target.value)}/><br></br>

          <input type="number" placeholder="enter student mobile no" value={mob} onChange={(e) => setMob(e.target.value)} /><br></br>

          <input type="text" placeholder="enter student city" value={city} onChange={(e) => setCity(e.target.value)} /><br></br>
          
          <label>Student Image</label>
          <input type="file" accept="image/*" onChange={(e) => setImg(e.target.files[0])} />

          
          <button onClick={handleAddStudent}>add student</button>
          <button onClick={() => setShowForm(false)}>Cancel</button>
          </div>
      )}

        {editStudent && (
          <div className="student-form">
            <h2>Edit Student Details</h2>
            <input type="text"  
            placeholder="Student name"
             value={editStudent.name}
             onChange={(e) =>
               setEditStudent({...editStudent,name:e.target.value})
             }
             />

             <input type="number"  
            placeholder="Student age"
             value={editStudent.age}
             onChange={(e) =>
               setEditStudent({...editStudent,age:e.target.value})
             }
             />

             <input type="text"  
            placeholder="Student course"
             value={editStudent.course}
             onChange={(e) =>
               setEditStudent({...editStudent,course:e.target.value})
             }
             />

             <input type="email"  
            placeholder="Student email"
             value={editStudent.email}
             onChange={(e) =>
               setEditStudent({...editStudent,email:e.target.value})
             }
             />

             <input type="number"  
            placeholder="Student mob no"
             value={editStudent.mob}
             onChange={(e) =>
               setEditStudent({...editStudent,mob:e.target.value})
             }
             />
             
             <input type="text"  
            placeholder="Student city"
             value={editStudent.city}
             onChange={(e) =>
               setEditStudent({...editStudent,city:e.target.value})
             }
             />
            <br></br>
            <br></br>
            <label>Update Student Image</label>
             <input type="file"  
            accept="image/*"
             onChange={(e) =>
               setEditStudent({...editStudent,image:e.target.files
                [0] ? URL.createObjectURL(e.target.files[0])
                : editStudent.image
               })
             }
             />

             <img src= {editStudent.image}
             alt={editStudent.name}
             width="100"
             />
             <br></br>
             <br></br>

             <button onClick ={handleUpdateStudent}>Update Student</button>
             <button onClick={() => setEditStudent(null)}>Cancel</button>
             
          </div>

        )}

       <input type="text"
        placeholder="search student"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <div className="student-container">
        {filteredStudent.map((student) => (
          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            age={student.age}
            course={student.course}
            email={student.email}
            mob={student.mob}
            city={student.city}
            image={student.image}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
      {filteredStudent.length === 0 && (
        <h3> no student found</h3>
      )}

      {selectedStudent && (
        <div className="profile-details">
          <h2>Student Full Details</h2>

          <img
            src={selectedStudent.image}
            alt={selectedStudent.name}
          />

          <h3>{selectedStudent.name}</h3>

          <p>Student ID: {selectedStudent.id}</p>

          <p>Age: {selectedStudent.age}</p>

          <p>Course: {selectedStudent.course}</p>

          <p>Mob No: {selectedStudent.mob}</p>

          <p>Email: {selectedStudent.email}</p>

          <p>City: {selectedStudent.city}</p>

          <button onClick={handleClose}>
            Close Profile
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;