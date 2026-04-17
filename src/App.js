import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Board from './components/Board';

const initialState = {
  columns: {
    todo:       { id: 'todo',       title: 'To Do',       taskIds: [] },
    inProgress: { id: 'inProgress', title: 'In Progress', taskIds: [] },
    done:       { id: 'done',       title: 'Done',        taskIds: [] },
  },
  tasks: {}
};

function App() {
  const [board, setBoard] = useState(initialState);

  function addTask(columnId, title, description = '') {
    const id = uuidv4();
    setBoard(prev => ({
      ...prev,
      tasks: { ...prev.tasks, [id]: { id, title, description } },
      columns: {
        ...prev.columns,
        [columnId]: {
          ...prev.columns[columnId],
          taskIds: [...prev.columns[columnId].taskIds, id]
        }
      }
    }));
  }

  function deleteTask(columnId, taskId) {
    setBoard(prev => {
      const newTasks = { ...prev.tasks };
      delete newTasks[taskId];
      return {
        ...prev,
        tasks: newTasks,
        columns: {
          ...prev.columns,
          [columnId]: {
            ...prev.columns[columnId],
            taskIds: prev.columns[columnId].taskIds.filter(id => id !== taskId)
          }
        }
      };
    });
  }

  function moveTask(taskId, fromColumnId, toColumnId) {
    if (fromColumnId === toColumnId) return;
    setBoard(prev => ({
      ...prev,
      columns: {
        ...prev.columns,
        [fromColumnId]: {
          ...prev.columns[fromColumnId],
          taskIds: prev.columns[fromColumnId].taskIds.filter(id => id !== taskId)
        },
        [toColumnId]: {
          ...prev.columns[toColumnId],
          taskIds: [...prev.columns[toColumnId].taskIds, taskId]
        }
      }
    }));
  }

  return (
    <Board
      board={board}
      addTask={addTask}
      deleteTask={deleteTask}
      moveTask={moveTask}
    />
  );
}

export default App;