import React, { createContext, useContext, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const BoardContext = createContext();

const initialState = {
  columns: {
    todo:       { id: 'todo',       title: 'To Do',       taskIds: [] },
    inProgress: { id: 'inProgress', title: 'In Progress', taskIds: [] },
    done:       { id: 'done',       title: 'Done',        taskIds: [] },
  },
  tasks: {}
};

export function BoardProvider({ children }) {
  const [board, setBoard] = useState(initialState);

  // Yeni task əlavə et
  function addTask(columnId, title, description = '') {
    const id = uuidv4();
    setBoard(prev => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [id]: { id, title, description }
      },
      columns: {
        ...prev.columns,
        [columnId]: {
          ...prev.columns[columnId],
          taskIds: [...prev.columns[columnId].taskIds, id]
        }
      }
    }));
  }

  // Task sil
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
    <BoardContext.Provider value={{ board, addTask, deleteTask, moveTask }}>
      {children}
    </BoardContext.Provider>
  );
}

export function useBoard() {
  return useContext(BoardContext);
}