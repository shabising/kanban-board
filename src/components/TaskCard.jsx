import React, { useState } from 'react';
import { COLORS } from '../constants/theme';

const COLUMN_ORDER = ['todo', 'inProgress', 'done'];

function TaskCard({ task, columnId, deleteTask, moveTask }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isKeyboardDragging, setIsKeyboardDragging] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description);

  // Mouse drag
  function handleDragStart(e) {
    e.dataTransfer.setData('taskId', task.id);
    e.dataTransfer.setData('fromColumnId', columnId);
    setIsDragging(true);
  }

  function handleDragEnd() {
    setIsDragging(false);
  }

  // Double-click edit
  function handleDoubleClick() {
    setIsEditing(true);
  }

  function handleSave() {
    task.title = editTitle;
    task.description = editDesc;
    setIsEditing(false);
  }

  // Keyboard drag
  function handleKeyDown(e) {
    if (isEditing) return;

    if ((e.key === 'Enter' || e.key === ' ') && !isKeyboardDragging) {
      e.preventDefault();
      setIsKeyboardDragging(true);
    } else if (isKeyboardDragging) {
      const currentIndex = COLUMN_ORDER.indexOf(columnId);

      if (e.key === 'ArrowRight' && currentIndex < COLUMN_ORDER.length - 1) {
        e.preventDefault();
        moveTask(task.id, columnId, COLUMN_ORDER[currentIndex + 1]);
        setIsKeyboardDragging(false);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        e.preventDefault();
        moveTask(task.id, columnId, COLUMN_ORDER[currentIndex - 1]);
        setIsKeyboardDragging(false);
      } else if (e.key === 'Escape') {
        setIsKeyboardDragging(false);
      }
    }
  }

  const cardStyle = {
    backgroundColor: isKeyboardDragging ? '#e8f0fe' : COLORS.cardBg,
    borderRadius: '8px',
    padding: '12px',
    boxShadow: isDragging
      ? '0 8px 16px rgba(0,0,0,0.15)'
      : `0 1px 4px ${COLORS.cardShadow}`,
    border: isKeyboardDragging
      ? '2px solid #4f6ef7'
      : `1px solid ${COLORS.cardBorder}`,
    cursor: 'grab',
    opacity: isDragging ? 0.5 : 1,
    transition: 'box-shadow 0.2s, opacity 0.2s',
    outline: 'none',
  };

  const titleStyle = {
    color: COLORS.textPrimary,
    fontWeight: '600',
    fontSize: '14px',
    marginBottom: '6px',
  };

  const descStyle = {
    color: COLORS.textSecondary,
    fontSize: '12px',
    marginBottom: '10px',
  };

  const deleteBtnStyle = {
    backgroundColor: COLORS.btnDelete,
    color: COLORS.btnText,
    border: 'none',
    borderRadius: '4px',
    padding: '4px 10px',
    fontSize: '12px',
    cursor: 'pointer',
    marginRight: '6px',
  };

  const saveBtnStyle = {
    backgroundColor: COLORS.btnAdd,
    color: COLORS.btnText,
    border: 'none',
    borderRadius: '4px',
    padding: '4px 10px',
    fontSize: '12px',
    cursor: 'pointer',
  };

  const inputStyle = {
    width: '100%',
    padding: '6px',
    borderRadius: '4px',
    border: `1px solid ${COLORS.columnHeader}`,
    fontSize: '14px',
    marginBottom: '6px',
    boxSizing: 'border-box',
  };

  const hintStyle = {
    fontSize: '11px',
    color: COLORS.btnAdd,
    marginTop: '6px',
  };

  if (isEditing) {
    return (
      <div style={cardStyle}>
        <input
          style={inputStyle}
          value={editTitle}
          onChange={e => setEditTitle(e.target.value)}
          autoFocus
        />
        <input
          style={inputStyle}
          value={editDesc}
          onChange={e => setEditDesc(e.target.value)}
          placeholder="Təsvir"
        />
        <button style={saveBtnStyle} onClick={handleSave}>Saxla</button>
      </div>
    );
  }

  return (
    <div
      style={cardStyle}
      draggable
      tabIndex={0}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
      aria-label={`Task: ${task.title}. Press Space to move with keyboard.`}
    >
      <div style={titleStyle}>{task.title}</div>
      {task.description && (
        <div style={descStyle}>{task.description}</div>
      )}
      {isKeyboardDragging && (
        <div style={hintStyle}>← → ilə köçür, Escape ilə ləğv et</div>
      )}
      <button
        style={deleteBtnStyle}
        onClick={() => deleteTask(columnId, task.id)}
        aria-label={`Delete task: ${task.title}`}
      >
        Sil
      </button>
    </div>
  );
}

export default TaskCard;