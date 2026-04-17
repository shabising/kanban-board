import React, { useState, useRef } from 'react';
import { COLORS, SPACING } from '../constants/theme';
import TaskCard from './TaskCard';
import AddTaskForm from './AddTaskForm';

function Column({ columnId, board, addTask, deleteTask, moveTask }) {
  const column = board.columns[columnId];
  const tasks = column.taskIds.map(id => board.tasks[id]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [width, setWidth] = useState(parseInt(SPACING.columnWidth));
  const isResizing = useRef(false);
  const startX = useRef(0);
  const startWidth = useRef(0);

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

  function handleResizeMouseDown(e) {
    e.preventDefault();
    isResizing.current = true;
    startX.current = e.clientX;
    startWidth.current = width;

    function handleMouseMove(e) {
      if (!isResizing.current) return;
      const diff = e.clientX - startX.current;
      const newWidth = Math.max(200, Math.min(500, startWidth.current + diff));
      setWidth(newWidth);
    }

    function handleMouseUp() {
      isResizing.current = false;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    }

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }

  const columnStyle = {
    backgroundColor: isDragOver ? COLORS.columnHeader : COLORS.columnBg,
    width: `${width}px`,
    minHeight: '500px',
    borderRadius: '8px',
    padding: SPACING.gap,
    display: 'flex',
    flexDirection: 'column',
    gap: SPACING.gap,
    transition: 'background-color 0.2s',
    border: isDragOver ? '2px dashed #0052cc' : '2px solid transparent',
    position: 'relative',
    flexShrink: 0,
  };

  const headerStyle = {
    backgroundColor: COLORS.columnHeader,
    padding: '8px 12px',
    borderRadius: '6px',
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    fontSize: '14px',
  };

  const resizerStyle = {
    position: 'absolute',
    right: '0',
    top: '0',
    width: '6px',
    height: '100%',
    cursor: 'col-resize',
    backgroundColor: 'transparent',
    borderRadius: '0 8px 8px 0',
    transition: 'background-color 0.2s',
  };

  return (
    <div
      style={columnStyle}
      data-column-id={columnId}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div style={headerStyle}>
        {column.title} ({tasks.length})
      </div>

      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          columnId={columnId}
          deleteTask={deleteTask}
          moveTask={moveTask}
        />
      ))}

      <AddTaskForm columnId={columnId} addTask={addTask} />

      <div
        style={resizerStyle}
        onMouseDown={handleResizeMouseDown}
        onMouseEnter={e => e.target.style.backgroundColor = '#4f6ef7'}
        onMouseLeave={e => e.target.style.backgroundColor = 'transparent'}
        title="Kolonun enini dəyiş"
      />
    </div>
  );
}

export default Column;