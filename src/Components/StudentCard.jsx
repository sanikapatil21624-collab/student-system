
function StudentCard(props) {
  return (
   <div>
<h2>Student Details</h2>
      



        <div className="student-card">
          <img src={props.image} alt={props.name} />
          <h3>{props.name}</h3>
          <p>Age: {props.age}</p>
          <p>Email: {props.email}</p>
          <p>Course: {props.course}</p>
          <p>City: {props.city}</p>
          <p>Mobile No: {props.mob}</p>
        </div>
        

        <button onClick={()=>props.onView(props.id)}>View Details </button>
        <button onClick={() => props.onEdit(props.id)}>Edit Student</button>
        <button onClick={() => props. onDelete(props.id)}>Delete</button>
        <br></br>
        <br></br>

</div>
   
  );
}

export default StudentCard;
