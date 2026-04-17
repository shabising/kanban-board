import React from 'react';
import { COLORS, SPACING } from '../constants/theme';
import Column from './Column';

function Board() {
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
        <Column columnId="todo" />
        <Column columnId="inProgress" />
        <Column columnId="done" />
      </div>
    </div>
  );
}

export default Board;