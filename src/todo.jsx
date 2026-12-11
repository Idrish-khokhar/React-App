import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
function Todo() {
  let [arr, setarr] = useState([]);
  let [newarr, setnewarr] = useState("");
  let addnew = () => {
    if (newarr > "") {
      setarr([...arr, { task: newarr, id: uuidv4(), isDone: false }]);
      setnewarr("");  
      alert("Task added successfully");
    } else alert("Enter a task to add");
  };
  let updateTodo = (event) => {
    setnewarr(event.target.value);
  };
  let handleSubmit = (e) => {
    e.preventDefault();
  };
  let deleteTodo = () => {
    if (arr.length > 0) {
      arr.pop();
      setarr([...arr]);
      alert("Last Task Deleted");
    }
  };
  let markAsDone = (id) => {
    
    setarr(
      arr.map((task)=>
      task.id===id?{...task,isDone:true}: task
      )
    );
  };

  return (
    <div
      style={{
        border: "2px solid blue",
        backgroundColor: "Purple",
        padding: "20px",
        height: "500px",
        width: "500px",
        color: "lightyellow",
      }}
    >
      <h1 style={{ marginBottom: "15px" }}>Todo App</h1>
      <form onSubmit={handleSubmit}>
        <input
          style={{
            backgroundColor: "white",
            color: "black",
          }}
          placeholder="Add task here"
          value={newarr}
          onChange={updateTodo}
        />
        <br />
        <button type="button" style={{ margin: "25px" }} onClick={addnew}>
          Add
        </button>
        <button type="button" onClick={deleteTodo}>
          Delete
          </button>
      </form>

      <hr />
      <p>Tasks Todo</p>

      <ul>
        {arr.map((e) => (
          <li key={e.id}>
            <span style={e.isDone ? { textDecorationLine: "line-through" } : {}}>
              {e.task}
            </span>
            <button style={{margin:"2px"}} onClick={() => markAsDone(e.id)}
            >
              Mark as done
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Todo;
