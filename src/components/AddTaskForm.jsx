import React, { useState } from 'react';
import { useBoard } from '../context/BoardContext';
import { COLORS } from '../constants/theme';

function AddTaskForm({ columnId }) {
  const { addTask } = useBoard();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit() {
    if (!title.trim()) return;
    addTask(columnId, title.trim(), description.trim());
    setTitle('');
    setDescription('');
    setIsOpen(false);
  }

  const addBtnStyle = {
    backgroundColor: 'transparent',
    border: 'none',
    color: COLORS.textSecondary,
    cursor: 'pointer',
    fontSize: '14px',
    padding: '6px',
    textAlign: 'left',
    width: '100%',
    borderRadius: '4px',
  };

  const inputStyle = {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: `1px solid ${COLORS.columnHeader}`,
    fontSize: '14px',
    color: COLORS.textPrimary,
    marginBottom: '8px',
    boxSizing: 'border-box',
  };

  const submitBtnStyle = {
    backgroundColor: COLORS.btnAdd,
    color: COLORS.btnText,
    border: 'none',
    borderRadius: '4px',
    padding: '6px 14px',
    cursor: 'pointer',
    fontSize: '14px',
    marginRight: '8px',
  };

  const cancelBtnStyle = {
    backgroundColor: 'transparent',
    border: 'none',
    color: COLORS.textSecondary,
    cursor: 'pointer',
    fontSize: '14px',
  };

  if (!isOpen) {
    return (
      <button style={addBtnStyle} onClick={() => setIsOpen(true)}>
        + Task əlavə et
      </button>
    );
  }

  return (
    <div>
      <input
        style={inputStyle}
        placeholder="Task adı"
        value={title}
        onChange={e => setTitle(e.target.value)}
        autoFocus
      />
      <input
        style={inputStyle}
        placeholder="Təsvir (istəyə bağlı)"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <div>
        <button style={submitBtnStyle} onClick={handleSubmit}>
          Əlavə et
        </button>
        <button style={cancelBtnStyle} onClick={() => setIsOpen(false)}>
          Ləğv et
        </button>
      </div>
    </div>
  );
}

export default AddTaskForm;