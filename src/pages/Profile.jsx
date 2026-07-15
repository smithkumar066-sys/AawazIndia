import { useState, useEffect } from "react";
import { getAuth } from "firebase/auth";
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import {
  saveProfile,
  getProfile,
} from "../services/profileServices";

import "../styles/Home.css";
import "../styles/Profile.css";

function Profile() {

  const auth = getAuth();
  const user = auth.currentUser;

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [photo, setPhoto] = useState("");

  const posts = JSON.parse(localStorage.getItem("posts")) || [];

  const myPosts = posts.filter(
    (post) => post.name === name
  );

  const totalPosts = myPosts.length;

  const totalLikes = myPosts.reduce((total, post) => {
    return total + post.likes;
  }, 0);

  const following =
    JSON.parse(localStorage.getItem("following")) || [];

  const followers = following.filter(
    (userName) => userName === name
  );

  useEffect(() => {

    async function loadProfile() {

      if (!user) return;

      const profile = await getProfile(user.uid);

      if (profile) {

        setName(profile.name || "");
        setBio(profile.bio || "");
        setPhoto(profile.photo || "");

      }

    }

    loadProfile();

  }, [user]);

  async function handleSaveProfile() {

    if (!user) {
      alert("Please Login First");
      return;
    }

    const result = await saveProfile(user.uid, {
      name,
      bio,
      photo,
    });

    if (result.success) {
      alert("Profile Saved ✅");
    } else {
      alert(result.message);
    }

  }

  return (

    <>

      <Navbar />

      <div className="home">

        <h1>My Profile 👤</h1>

        <ProfileCard
          photo={photo}
          name={name}
          bio={bio}
          totalPosts={totalPosts}
          totalLikes={totalLikes}
          followers={followers.length}
          following={following.length}
        />

        <div className="post-box">

          <h2>Edit Profile</h2>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <br />
          <br />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => {

              const file = e.target.files[0];

              if (file) {

                if (file.size > 500000) {
                  alert("Please upload image less than 500KB");
                  return;
                }

                const reader = new FileReader();

                reader.onloadend = () => {
                  setPhoto(reader.result);
                };

                reader.readAsDataURL(file);

              }

            }}
          />

          <br />
          <br />

          <textarea
            placeholder="Write your bio..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          ></textarea>

          <br />
          <br />

          <button onClick={handleSaveProfile}>
            Save Profile
          </button>

        </div>        {/* ✅ My Posts Gallery */}

        <div className="feed">

          <h2>📷 My Posts</h2>

          <div className="profile-posts">

            {myPosts.length === 0 ? (

              <p>No Posts Yet</p>

            ) : (

              myPosts.map((post, index) => (

                <div className="post" key={index}>

                  {post.image && (
                    <img
                      src={post.image}
                      alt="Post"
                      width="250"
                    />
                  )}

                  <p>{post.text}</p>

                  <p>❤️ {post.likes} Likes</p>

                </div>

              ))

            )}

          </div>

        </div>

      </div>

    </>

  );

}

export default Profile;