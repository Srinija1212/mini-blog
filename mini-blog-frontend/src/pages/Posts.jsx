import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchPosts = async () => {
    const res = await API.get("/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const deletePost = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      await API.delete(`/posts/${id}`);
      fetchPosts();
    }
  };

  return (
    <div>
      <h2>All Posts</h2>
      {posts.map((p) => (
        <div key={p._id} className="post-card">
          <h3 className="post-title">{p.title}</h3>
          <p className="post-content">{p.content}</p>
          <p className="post-meta">By {p.author?.username}</p>

          {token &&
            p.author?._id === JSON.parse(atob(token.split(".")[1])).id && (
              <div>
                <button onClick={() => navigate(`/edit/${p._id}`)}>Edit</button>
                <button
                  onClick={() => deletePost(p._id)}
                  style={{ background: "#dc3545" }}
                >
                  Delete
                </button>
              </div>
            )}
        </div>
      ))}
    </div>
  );
}
