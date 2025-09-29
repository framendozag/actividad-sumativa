import React, { useState, useEffect } from 'react'

export default function PostsList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando publicaciones...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <div className="row">
      {posts.slice(0, 10).map(post => (
        <div key={post.id} className="col-12 mb-3">
          <div className="card shadow-sm">
            <div className="card-body text-start">
              <h5 className="card-title">{post.title}</h5>
              <p className="card-text">{post.body}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}