import React, { useState } from 'react';
import { useBoard } from '../context/BoardContext';
import { COLORS } from '../constants/theme';

function TaskCard({ task, columnId }) {
  const { deleteTask } = useBoard();
  const [isDragging, setIsDragging] = useState(false);

  function handleDragStart(e) {
    e.dataTransfer.setData('taskId', task.id);
    e.dataTransfer.setData('fromColumnId', columnId);
    setIsDragging(true);
  }

  function handleDragEnd() {
    setIsDragging(false);
  }

  const cardStyle = {
    backgroundColor: COLORS.cardBg,
    borderRadius: '6px',
    padding: '12px',
    boxShadow: isDragging
      ? '0 8px 16px rgba(0,0,0,0.2)'
      : `0 1px 4px ${COLORS.cardShadow}`,
    cursor: 'grab',
    opacity: isDragging ? 0.5 : 1,
    transition: 'box-shadow 0.2s, opacity 0.2s',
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
  };

  return (
    <div
      style={cardStyle}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div style={titleStyle}>{task.title}</div>
      {task.description && (
        <div style={descStyle}>{task.description}</div>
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