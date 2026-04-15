// // 
// import { useEffect, useState } from 'react'
// import API from '../api'
// import { useAuth } from '../context/AuthContext'

// export default function PostCard({ post, onDeleted }) {
//   const { user } = useAuth()
//   const [likes, setLikes] = useState([])
//   const [comments, setComments] = useState([])
//   const [comment, setComment] = useState('')

//   useEffect(() => {
//     loadMeta()
//   }, [post.id])

//   const loadMeta = async () => {
//     const likesRes = await API.get(`/api/engagement/likes/${post.id}`)
//     const commentsRes = await API.get(`/api/engagement/comments/${post.id}`)
//     setLikes(likesRes.data)
//     setComments(commentsRes.data)
//   }

//   const toggleLike = async () => {
//     await API.post('/api/engagement/likes/toggle', {
//       postId: post.id,
//       userId: Number(user.userId)
//     })
//     loadMeta()
//   }

//   const addComment = async (e) => {
//     e.preventDefault()
//     if (!comment.trim()) return

//     await API.post('/api/engagement/comments', {
//       postId: post.id,
//       userId: Number(user.userId),
//       username: user.username,
//       content: comment
//     })

//     setComment('')
//     loadMeta()
//   }

//   const deletePost = async () => {
//     await API.delete(`/api/posts/${post.id}`)
//     onDeleted?.(post.id)
//   }

//   return (
//     <div className="post-card">
//       <div className="post-header">
//         <div className="post-user">
//           <div className="avatar">
//             {post.username?.charAt(0)?.toUpperCase() || 'U'}
//           </div>
//           <div className="username">{post.username}</div>
//         </div>

//         {String(post.userId) === String(user?.userId) && (
//           <button className="delete-btn" onClick={deletePost}>
//             Delete
//           </button>
//         )}
//       </div>

//       {post.mediaType === 'video' ? (
//         <video controls className="post-media" src={post.mediaUrl} />
//       ) : (
//         <img className="post-media" src={post.mediaUrl} alt="post" />
//       )}

//       <div className="post-content">
//         <div className="post-actions">
//           <button className="like-btn" onClick={toggleLike}>Like</button>
//           <span className="likes-count">{likes.length} likes</span>
//         </div>

//         <p className="caption">
//           <strong>{post.username}</strong> {post.caption}
//         </p>

//         <div className="comments">
//           {comments.length === 0 ? (
//             <div className="comment-item">No comments yet</div>
//           ) : (
//             comments.map((item) => (
//               <div className="comment-item" key={item.id}>
//                 <b>{item.username}</b> {item.content}
//               </div>
//             ))
//           )}
//         </div>

//         <form onSubmit={addComment} className="comment-form">
//           <input
//             value={comment}
//             onChange={(e) => setComment(e.target.value)}
//             placeholder="Add a comment"
//           />
//           <button type="submit">Post</button>
//         </form>
//       </div>
//     </div>
//   )
// }

import { useEffect, useState } from 'react'
import API from '../api'
import { useAuth } from '../context/AuthContext'

export default function PostCard({ post, onDeleted }) {
  const { user } = useAuth()
  const [likes, setLikes] = useState([])
  const [comments, setComments] = useState([])
  const [comment, setComment] = useState('')

  useEffect(() => {
    loadMeta()
  }, [post.id])

  const loadMeta = async () => {
    const likesRes = await API.get(`/api/engagement/likes/${post.id}`)
    const commentsRes = await API.get(`/api/engagement/comments/${post.id}`)
    setLikes(likesRes.data)
    setComments(commentsRes.data)
  }

  const toggleLike = async () => {
    await API.post('/api/engagement/likes/toggle', {
      postId: post.id,
      userId: Number(user.userId)
    })
    loadMeta()
  }

  const addComment = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return

    await API.post('/api/engagement/comments', {
      postId: post.id,
      userId: Number(user.userId),
      username: user.username,
      content: comment
    })

    setComment('')
    loadMeta()
  }

  const deletePost = async () => {
    await API.delete(`/api/posts/${post.id}`)
    onDeleted?.(post.id)
  }

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-user">
          <div className="post-avatar">
            {post.username?.charAt(0)?.toUpperCase() || 'U'}
          </div>

          <div className="post-user-meta">
            <div className="username">{post.username}</div>
            <div className="post-time">Recent post</div>
          </div>
        </div>

        {String(post.userId) === String(user?.userId) && (
          <button className="delete-btn" onClick={deletePost}>Delete</button>
        )}
      </div>

      <div className="post-media-wrap">
        {post.mediaType === 'video' ? (
          <video controls className="post-media post-media-large" src={post.mediaUrl} />
        ) : post.mediaType === 'audio' ? (
          <div className="audio-box">
            <audio controls src={post.mediaUrl} style={{ width: '100%' }} />
          </div>
        ) : (
          <img className="post-media post-media-large" src={post.mediaUrl} alt="post" />
        )}
      </div>

      <div className="post-content">
        <div className="post-actions">
          <button className="like-btn" onClick={toggleLike}>Like</button>
          <span className="likes-count">{likes.length} likes</span>
        </div>

        <p className="caption">
          <strong>{post.username}</strong> {post.caption}
        </p>

        <div className="comments">
          {comments.length === 0 ? (
            <div className="comment-item">No comments yet</div>
          ) : (
            comments.map((item) => (
              <div className="comment-item" key={item.id}>
                <b>{item.username}</b> {item.content}
              </div>
            ))
          )}
        </div>

        <form onSubmit={addComment} className="comment-form">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment"
          />
          <button type="submit">Post</button>
        </form>
      </div>
    </div>
  )
}