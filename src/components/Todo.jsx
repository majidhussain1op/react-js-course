import React, { useState } from 'react';
import TodoDeletePopup from './TodoDeletePopup';

function Todo(props) {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="todo-item">
     <h2>Finish fronted crash course</h2>
     <button onClick={() => setShowPopup(true)}>Delete</button>
      {showPopup && <TodoDeletePopup onConfirm={props.onDelete} onCancel={() => setShowPopup(false)} />}
    </div>
  )
}
export default Todo