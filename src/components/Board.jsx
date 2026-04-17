import React from 'react';
import { COLORS, SPACING } from '../constants/theme';
import Column from './Column';

function Board({ board, addTask, deleteTask, moveTask }) {
  const boardStyle = {
    backgroundColor: COLORS.boardBg,
    minHeight: '100vh',
    padding: SPACING.gap,
  };

  const titleStyle = {
    color: COLORS.textPrimary,
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: SPACING.gap,
    padding: '8px',
  };

  const columnsStyle = {
    display: 'flex',
    gap: SPACING.gap,
    alignItems: 'flex-start',
  };

  return (
    <div style={boardStyle}>
      <div style={titleStyle}>📋 Kanban Board</div>
      <div style={columnsStyle}>
        <Column columnId="todo"       board={board} addTask={addTask} deleteTask={deleteTask} moveTask={moveTask} />
        <Column columnId="inProgress" board={board} addTask={addTask} deleteTask={deleteTask} moveTask={moveTask} />
        <Column columnId="done"       board={board} addTask={addTask} deleteTask={deleteTask} moveTask={moveTask} />
      </div>
    </div>
  );
}

export default Board;