// src/ui/interactiveTodoList.ts

import { createElement } from 'react';

interface TodoItem {
  id: string;
  description: string;
  completed: boolean;
}

interface TodoListProps {
  items: TodoItem[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onAdd: (description: string) => void;
}

export function InteractiveTodoList({ items, onToggle, onRemove, onAdd }: TodoListProps) {
  const handleAdd = () => {
    const description = prompt('Enter new task:');
    if (description && description.trim() !== '') {
      onAdd(description.trim());
    }
  };

  return (
    <div className="todo-container" style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '4px', maxWidth: '400px' }}>
      <h3>Task Planning</h3>
      <button onClick={handleAdd} style={{ marginBottom: '10px' }}>Add Task</button>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(item => (
          <li key={item.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => onToggle(item.id)}
              style={{ marginRight: '8px' }}
            />
            <span
              style={{
                flexGrow: 1,
                textDecoration: item.completed ? 'line-through' : 'none',
                color: item.completed ? '#888' : '#000'
              }}
            >
              {item.description}
            </span>
            <button
              onClick={() => onRemove(item.id)}
              style={{
                marginLeft: '8px',
                background: 'transparent',
                border: 'none',
                color: '#c00',
                cursor: 'pointer'
              }}
              aria-label="Remove task"
            >
              ✖
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}