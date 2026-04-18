import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'
import { useAuth } from '../context/AuthContext'

export default function CreatePostPage() {
  const [caption, setCaption] = useState('')
  const [file, setFile] = useState(null)
  const navigate = useNavigate()
  const { user } = useAuth()

  const submit = async (e) => {
    e.preventDefault()
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)

    const uploadRes = await API.post('/api/media/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })

    await API.post('/api/posts', {
      userId: Number(user.userId),
      username: user.username,
      caption,
      mediaUrl: uploadRes.data.url,
      mediaType: uploadRes.data.type
    })

    navigate('/')
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      
      <form
        onSubmit={submit}
        className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl w-full max-w-lg space-y-6 border border-gray-200"
      >
        <h2 className="text-3xl font-extrabold text-center text-gray-800">
          Create Post
        </h2>

        {/* Caption */}
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-2">
            Caption
          </label>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write something amazing..."
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          />
        </div>

        {/* Upload Box */}
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition">
          <input
            type="file"
            accept="image/*,video/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full cursor-pointer"
          />
          <p className="text-sm text-gray-500 mt-2">
            Drag & drop or select media (image/video)
          </p>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-3 rounded-xl font-bold text-lg hover:opacity-90 transition"
        >
          Upload Post 🚀
        </button>
      </form>
    </div>
  )
}