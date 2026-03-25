import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo, editTodo, setFilter } from './redux/todoSlice';

const App = () => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();
  const { list, filter } = useSelector((state) => state.todos);

 
  const filteredTodos = list.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'Arial' }}>
      <h3>Redux Todo App</h3>

    
      <div style={{ display: 'flex', gap: '5px' }}>
        <input
          style={{ flex: 1, padding: '8px' }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nhập công việc..."
        />
        <button onClick={() => {
          if (text.trim()) {
            dispatch(addTodo(text));
            setText('');
          }
        }}>Add</button>
      </div>

    
      <div style={{ margin: '15px 0', display: 'flex', gap: '10px' }}>
        {['all', 'active', 'completed'].map((f) => (
          <button 
            key={f}
            style={{ fontWeight: filter === f ? 'bold' : 'normal', textTransform: 'capitalize' }}
            onClick={() => dispatch(setFilter(f))}
          >
            {f}
          </button>
        ))}
      </div>

    
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredTodos.map((todo) => (
          <li key={todo.id} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            padding: '8px 0',
            borderBottom: '1px solid #eee'
          }}>
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', flex: 1 }}>
              {todo.text}
            </span>
            
            <div style={{ display: 'flex', gap: '5px' }}>
              <button onClick={() => dispatch(toggleTodo(todo.id))}>
                {todo.completed ? 'Undo' : 'Done'}
              </button>
              <button onClick={() => {
                const val = prompt('Sửa nội dung:', todo.text);
                if (val) dispatch(editTodo({ id: todo.id, newText: val }));
              }}>Edit</button>
              <button onClick={() => dispatch(deleteTodo(todo.id))} style={{ color: 'red' }}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      {filteredTodos.length === 0 && <p style={{ color: '#888' }}>Trống...</p>}
    </div>
  );
};

export default App;