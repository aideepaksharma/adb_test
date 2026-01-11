import './App.css';
import { useState, useEffect } from 'react';

export function App() {
  const [todos, setTodos] = useState([]);
  const [description, setDescription] = useState('');

  // Function to fetch todos from the Django backend
  const fetchTodos = async () => {
    try {
      const response = await fetch('http://localhost:8000/todos/');
      if (response.ok) {
        const data = await response.json();
        setTodos(data);
      } else {
        console.error('Failed to fetch todos');
      }
    } catch (error) {
      console.error('Error connecting to backend:', error);
    }
  };
  
  useEffect(() => {
    fetchTodos();
  }, []);

  // Handle form submission to create a new todo
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description) return;

    try {
      const response = await fetch('http://localhost:8000/todos/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description: description }),
      });

      if (response.ok) {
        setDescription('');
        fetchTodos();
      } else {
        console.error('Failed to create todo');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <div className="App">
      <div>
        <h1>List of TODOs</h1>
        {todos.length === 0 ? (
          <p>No todos found.</p>
        ) : (
          <ul>
            {todos.map((todo) => (
              <li key={todo._id}>{todo.description}</li>
            ))}
          </ul>
        )}
      </div>
      <div>
        <h1>Create a ToDo</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="todo">ToDo: </label>
            <input 
              type="text" 
              id="todo"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
            />
          </div>
          <div style={{"marginTop": "5px"}}>
            <button type="submit">Add ToDo!</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;