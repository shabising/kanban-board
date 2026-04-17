import React, { useState } from 'react';
import { useBoard } from '../context/BoardContext';
import { COLORS, SPACING } from '../constants/theme';
import TaskCard from './TaskCard';
import AddTaskForm from './AddTaskForm';

function Column({ columnId }) {
  const { board } = useBoard();
  const column = board.columns[columnId];
  const tasks = column.taskIds.map(id => board.tasks[id]);

  const [isDragOver, setIsDragOver] = useState(false);
  const { moveTask } = useBoard();

  function handleDragOver(e) {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave() {
    setIsDragOver(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('taskId');
    const fromColumnId = e.dataTransfer.getData('fromColumnId');
    moveTask(taskId, fromColumnId, columnId);
  }

  const columnStyle = {
    backgroundColor: isDragOver ? COLORS.columnHeader : COLORS.columnBg,
    width: SPACING.columnWidth,
    minHeight: '500px',
    borderRadius: '8px',
    padding: SPACING.gap,
    display: 'flex',
    flexDirection: 'column',
    gap: SPACING.gap,
    transition: 'background-color 0.2s',
    border: isDragOver ? '2px dashed #0052cc' : '2px solid transparent',
  };

  const headerStyle = {
    backgroundColor: COLORS.columnHeader,
    padding: '8px 12px',
    borderRadius: '6px',
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    fontSize: '14px',
  };

  return (
    <div
      style={columnStyle}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div style={headerStyle}>
        {column.title} ({tasks.length})
      </div>

      {tasks.map(task => (
        <TaskCard key={task.id} task={task} columnId={columnId} />
      ))}

      <AddTaskForm columnId={columnId} />
    </div>
  );
}

export default Column;