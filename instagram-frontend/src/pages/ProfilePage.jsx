import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import API from '../api'

export default function ProfilePage() {
  const { username } = useParams()
  const [profile, setProfile] = useState(null)
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const load = async () => {
      const profileRes = await API.get(`/api/users/username/${username}`)
      setProfile(profileRes.data)
      const postsRes = await API.get(`/api/posts/user/${profileRes.data.userId}`)
      setPosts(postsRes.data)
    }
    load()
  }, [username])

  if (!profile) return <div className="page">Loading...</div>

  return (
    <div className="page">
      <h2>{profile.username}</h2>
      <p>{profile.bio || 'No bio yet'}</p>
      <div className="grid">
        {posts.map((post) => (
          post.mediaType === 'video'
            ? <video key={post.id} src={post.mediaUrl} controls className="grid-item" />
            : <img key={post.id} src={post.mediaUrl} alt="post" className="grid-item" />
        ))}
      </div>
    </div>
  )
}
