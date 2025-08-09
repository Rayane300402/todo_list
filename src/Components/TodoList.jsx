/* eslint-disable no-unused-vars */
import { useState } from "react";
import "./TodoList.css";

const TodoList = () => {
  const [todo, setTodo] = useState([]);
  const [headingInput, setHeadingInput] = useState("");
  const [listInputs, setListInputs] = useState({});

  const handleAddTodo = () => {
    if (headingInput.trim() === "") {
      alert("Please enter a heading");
      return;
    } else {
      setTodo([...todo, { heading: headingInput, lists: [] }]);
      setHeadingInput("");
    }
  };

  const handleDeleteTodo = (index) => {
    const updateTodo = todo.filter((_, i) => i !== index); 
    setTodo([...updateTodo]);
  };

 const handleListInputChange = (index, value) => {
    setListInputs({ ...listInputs, [index]: value }); 
};

  const handleAddList = (index) => {
    if (listInputs[index] && listInputs[index].trim() === "") {
      alert("Please enter a list item");
      return;
    } else {
      const updatedTodo = [...todo];
      updatedTodo[index].lists.push(listInputs[index]);
      setTodo(updatedTodo);
      setListInputs((prevInputs) => ({
        ...prevInputs,
        [index]: "",
      }));
    }

  };

  return (
    <>
      <div className="todo-container">
        <h1 className="title">My Todo List</h1>
        <div className="input-container">
          <input
            type="text"
            className="heading-input"
            placeholder="Enter heading"
            value={headingInput}
            onChange={(e) => {
              setHeadingInput(e.target.value);
            }}
          />

          <button className="add-list-button" onClick={handleAddTodo}>
            Add Heading
          </button>
        </div>
      </div>

      
      <div className="todo_main">
        
        {todo.map((todo, index) => (
          <div key={index} className="todo-card">
            <div className="heading_todo">
              <h3>{todo.heading}</h3>
              <button
                className="delete-button-heading"
                onClick={() => handleDeleteTodo(index)}
              >
                Delete Heading{" "}
              </button>
            </div>
            <div className="add_list">
              <input
                type="text"
                className="list-input"
                placeholder="Add List"
                value={listInputs[index] || ""} // Use the value from listInputs array based on the current heading index
                onChange={(e) => handleListInputChange(index, e.target.value)}
              />
              <button
                className="add-list-button"
                onClick={() => handleAddList(index)}
              >
                Add List
              </button>
            </div>
            <ul>

              {
                todo.lists.map((list, i) => (
                  <li key={i} className="todo_inside_list">
                    <p>{list}</p>
                  </li>
                ))
              }
    
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

export default TodoList;
