import './App.css'
import AddTodo from "./components/AddTodo";
import TodosList from './components/TodosList'
import { TodosProvider } from './context/TodosContext'
import { FilterProvider } from './context/FilterContext'

function App() {
  return (
    <TodosProvider>
      <FilterProvider>
        <h1>Todos Context</h1>
        <AddTodo />
        <TodosList />
      </FilterProvider>
    </TodosProvider>
  )
}

export default App
