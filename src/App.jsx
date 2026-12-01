import { useReducer, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Form from "./components/Form";
import TodoCard from "./components/TodoCard";
import Reducer from "./components/Reducer";

function App() {
  const initialState = {
    taskName: "",
    taskDesc: "",
    tasks: [],
    filteredTask: "All",
    currentId: null
  }

  const [state, dispatcher] = useReducer(Reducer, initialState)

  const filterdTaskList = state.tasks.filter((task) => {
    if (state.filteredTask === "All") return true;
    return task.status === state.filteredTask;
  });

  return (
    <div className="container">
      <Header />
      <div className="body-container">
        <div className="form-container">
          <Form
            state={state}
            dispatcher={dispatcher}
          />
        </div>
        <div className="todo-container">
          <div className="todo-head">
            <h3>My Tasks</h3>
            <select
              value={state.filteredTask}
              onChange={(e) => dispatcher({type: "SET_FILTER", value: e.target.value})}
            >
              <option value="All">All</option>
              <option value="Not Completed">Not Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <hr />

          {state.tasks.length > 0 ? (
            filterdTaskList.length > 0 ? (
              filterdTaskList.map((task) => (
                <TodoCard
                  key={task.id}
                  task={task}
                  dispatcher={dispatcher}
                />
              ))
            ) : (
              <h4 style={{ textAlign: "center" }}>
                <i>No results found for this status...</i>
              </h4>
            )
          ) : (
            <h4 style={{ textAlign: "center" }}>
              <i>Create your tasks</i>
            </h4>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
