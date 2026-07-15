import { useNavigate } from "react-router-dom";

function ProfileCard({
  photo,
  name,
  bio,
  totalPosts,
  totalLikes,
  followers,
  following,
}) {

  const navigate = useNavigate();

  return (
    <div className="post-box profile-card">

      {photo ? (
        <img
          src={photo}
          alt="Profile"
          width="150"
          height="150"
          style={{
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "15px",
          }}
        />
      ) : (
        <div
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            background: "#ddd",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "auto",
            fontSize: "50px",
          }}
        >
          👤
        </div>
      )}

      <h2>
        {name || "Enter Your Name"}
      </h2>


      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          margin: "20px 0",
          flexWrap: "wrap",
        }}
      >

        <div>
          <b>{totalPosts}</b>
          <br />
          Posts
        </div>


        <div>
          <b>{totalLikes}</b>
          <br />
          Likes
        </div>


        <div
          onClick={() => navigate("/followers")}
          style={{
            cursor: "pointer",
            textAlign: "center",
          }}
        >
          <b>{followers}</b>
          <br />
          Followers
        </div>


        <div
          onClick={() => navigate("/following")}
          style={{
            cursor: "pointer",
            textAlign: "center",
          }}
        >
          <b>{following}</b>
          <br />
          Following
        </div>


      </div>


      <p>
        <b>Bio:</b>
        <br />
        {bio || "Write something about yourself..."}
      </p>


      <button>
        Edit Profile ✏️
      </button>


    </div>
  );
}

export default ProfileCard;