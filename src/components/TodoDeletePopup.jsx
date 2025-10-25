function TodoDeletePopup({ onConfirm, onCancel }) {
  return (
    <div className="popup">
      <p>Are you sure you want to delete this todo?</p>
      <button className="popup-button" onClick={onConfirm}>Yes</button>
      <button className="popup-button-cancel" onClick={onCancel}>No</button>
    </div>
  );
}

export default TodoDeletePopup;