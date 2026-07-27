import React, { useEffect } from 'react'

const App = () => {
  const [users, setUsers] = React.useState([])
  const [loading, setLoading] = React.useState(true)  

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users' )
        const data = await response.json()
        setUsers(data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching users:', error)
        setLoading(false)
      }
    };
    fetchUsers()
  }, [])

  return (
    <div>
      <h1>User List Project using useEffect</h1>
      <br />

      <h2>User List</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
