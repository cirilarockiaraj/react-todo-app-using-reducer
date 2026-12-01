import React from "react";

const Form = ({ state, dispatcher }) => {

  const clearForm = () => {
    dispatcher({ type: "RESET_FORM" })
  }

  const submitForm = (e) => {
    e.preventDefault();
    const { task_id, task_name, task_desc } = e.currentTarget.elements;
    dispatcher({ type: "SET_TASK_NAME", value: task_name.value })
    dispatcher({ type: "SET_TASK_DESC", value: task_desc.value })
    if (task_id?.value) {
      dispatcher({ type: "UPDATE_TODO", id: task_id.value })
    } else {
      dispatcher({ type: "ADD_TODO" })
    }
    dispatcher({ type: "RESET_FORM" })
  }

  return (
    <form className="form" onSubmit={submitForm}>
      <div className="form-head">
        <i
          className={`fa-solid ${state.currentId ? "fa-pencil" : "fa-file-import"
            }`}
        ></i>

        <h3>{state.currentId ? "Update" : "Add"} Task</h3>
      </div>

      <hr />

      <input
        type="hidden"
        name="task_id"
        value={state.currentId ?? ""}
      />

      <div className="field-set">
        <label htmlFor="taskName">Task *</label>

        <input
          type="text"
          name="task_name"
          id="taskName"
          value={state.taskName ?? ""}
          onChange={(e) =>
            dispatcher({
              type: "SET_TASK_NAME",
              value: e.target.value
            })
          }
          required
        />
      </div>

      <div className="field-set">
        <label htmlFor="taskDesc">Description</label>

        <textarea
          name="task_desc"
          id="taskDesc"
          value={state.taskDesc ?? ""}
          onChange={(e) =>
            dispatcher({
              type: "SET_TASK_DESC",
              value: e.target.value
            })
          }
          rows={3}
        />
      </div>

      <div className="button-set">
        <button
          type="button"
          onClick={clearForm}
          className="clear-btn"
        >
          Clear
        </button>

        <button type="submit" className="add-btn">
          {state.currentId ? "Update" : "Add"}
        </button>
      </div>
    </form>
  );
};

export default Form;
