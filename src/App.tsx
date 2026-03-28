import './App.css'
import Count from './components/Count'
import ToDoList from './components/ToDoList'
import UserCard from './components/UserCard'
import type { User } from './types/User'

function App() {
  const users : User[] = [{name: "Alice", age: 30, isOnline: true},{name: "Bob", age: 25, isOnline: false},{name: "Charlie", age: 35, isOnline: true}]
return (
    <div>
      <div>
      {users.map((user,index) => (
        <UserCard key={index} name={user.name} age={user.age} isOnline={user.isOnline} />
      ))}
    </div>
    <div>
      <Count />
    </div>
    <hr />
    <div>
      <ToDoList />
    </div>
    </div>

  )
}

export default App