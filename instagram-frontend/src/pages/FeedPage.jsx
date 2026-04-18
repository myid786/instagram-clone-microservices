// import { useEffect, useState } from 'react'
// import API from '../api'
// import PostCard from '../components/PostCard'

// export default function FeedPage() {
//   const [posts, setPosts] = useState([])

//   const loadPosts = async () => {
//     const { data } = await API.get('/api/posts')
//     setPosts(data)
//   }

//   useEffect(() => {
//     loadPosts()
//   }, [])

//   return (
//     <div className="page">
//       <h2>Feed</h2>
//       {posts.map((post) => (
//         <PostCard key={post.id} post={post} onDeleted={() => loadPosts()} />
//       ))}
//     </div>
//   )
// }

import { useEffect, useState } from 'react'
import API from '../api'
import PostCard from '../components/PostCard'

export default function FeedPage() {
  const [posts, setPosts] = useState([])

  const loadPosts = async () => {
    const { data } = await API.get('/api/posts')
    setPosts(data)
  }

  useEffect(() => {
    loadPosts()
  }, [])

  return (
    <div className="page">
      <h2 className="page-title">Feed</h2>

      {posts.length === 0 ? (
        <div className="empty-state">
          <h3>No posts yet</h3>
          <p>Create your first image or video post to see it here.</p>
        </div>
      ) : (
        <div className="feed-list">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onDeleted={() => loadPosts()} />
          ))}
        </div>
      )}
    </div>
  )
}