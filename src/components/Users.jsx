import { useEffect, useState } from 'react'

const USERS_API = 'https://jsonplaceholder.typicode.com/users'

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // When component loads, this effect will run once.
    // It fetches the user data and stores it in local state.
    const controller = new AbortController()

    async function fetchUsers() {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(USERS_API, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`)
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message ?? 'Unknown error')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()

    // Cleanup: abort the request if the component unmounts
    return () => controller.abort()
  }, [])

  if (loading) {
    return <p>Loading users…</p>
  }

  if (error) {
    return <p style={{ color: 'red' }}>Error: {error}</p>
  }

  return (
    <div>
      <p>Total users: {users.length}</p>
      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: 10 }}>
            <strong>{user.name}</strong>
            <br />
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
