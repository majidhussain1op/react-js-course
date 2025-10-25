
import './App.css'
import Todo from './components/Todo'
import TodoTitle from './components/TodoTitle'

function App() {
 

  return (
    <>
     <TodoTitle/>
    <Todo onDelete={() => alert('Todo deleted')} />
    <Todo onDelete={() => alert('Todo deleted')} />
    <Todo onDelete={() => alert('Todo deleted')} />
    <Todo onDelete={() => alert('Todo deleted')} />
    </>
  )
}

export default App
// --- a/file:///c%3A/Users/NDCOM/OneDrive/Desktop/reactjs%20course/reactjs%20course/src/App.jsx