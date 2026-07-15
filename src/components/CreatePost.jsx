import { useState } from "react";
import { addPost } from "../services/postService";

function CreatePost({ name, profilePhoto, refreshPosts }) {
  const [post, setPost] = useState("");
  const [image, setImage] = useState("");

  async function handlePost() {
    if (name.trim() === "" || post.trim() === "") return;

    await addPost({
      name,
      photo: profilePhoto,
      text: post,
      image,
      likes: 0,
      comments: [],
    });

    setPost("");
    setImage("");

    refreshPosts();
  }

  return (
    <div className="post-box">
      <h2>Create a Post</h2>

      <h3>
        Posting as: {name || "Please create profile first"}
      </h3>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files[0];

          if (file) {
            const reader = new FileReader();

            reader.onloadend = () => {
              setImage(reader.result);
            };

            reader.readAsDataURL(file);
          }
        }}
      />

      <br />
      <br />

      <textarea
        placeholder="Share your thoughts..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handlePost}>
        Post
      </button>
    </div>
  );
}

export default CreatePost;