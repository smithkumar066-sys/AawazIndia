import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import "../styles/Home.css";

function Home() {
  const [name, setName] = useState("");
  const [post, setPost] = useState("");
  const [image, setImage] = useState("");

  const [comments, setComments] = useState({});

  const [profilePhoto] = useState(() => {
    return localStorage.getItem("profilePhoto") || "";
  });


  const [following, setFollowing] = useState(() => {
    const savedFollowing = localStorage.getItem("following");
    return savedFollowing ? JSON.parse(savedFollowing) : [];
  });


  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem("posts");
    return savedPosts ? JSON.parse(savedPosts) : [];
  });



  useEffect(() => {
    const savedName = localStorage.getItem("profileName");

    if (savedName) {
      setName(savedName);
    }
  }, []);



  function addPost() {

    if (name.trim() === "" || post.trim() === "") return;


    setPosts([
      ...posts,
      {
        name: name,
        photo: profilePhoto,
        text: post,
        image: image,
        likes: 0,
        comments: [],
      },
    ]);


    setPost("");
    setImage("");
  }



  function deletePost(index) {

    const newPosts = posts.filter((_, i) => i !== index);

    setPosts(newPosts);

  }



  function likePost(index) {

    const newPosts = posts.map((item, i) => {

      if (i === index) {

        return {
          ...item,
          likes: item.likes + 1,
        };

      }

      return item;

    });


    setPosts(newPosts);

  }



  function addComment(index) {

    if (!comments[index] || comments[index].trim() === "") return;


    const newPosts = posts.map((item, i) => {

      if (i === index) {

        return {
          ...item,
          comments: [
            ...(item.comments || []),
            {
              name: name,
              text: comments[index],
            },
          ],
        };

      }

      return item;

    });


    setPosts(newPosts);


    setComments({
      ...comments,
      [index]: "",
    });

  }



  function followUser(userName) {

    if (following.includes(userName)) {

      setFollowing(
        following.filter((user)=> user !== userName)
      );

    } else {

      setFollowing([
        ...following,
        userName
      ]);

    }

  }




  useEffect(() => {

    localStorage.setItem("posts", JSON.stringify(posts));

  }, [posts]);



  useEffect(() => {

    localStorage.setItem(
      "following",
      JSON.stringify(following)
    );

  }, [following]);





  return (
    <>

      <Navbar />


      <div className="home">


        <h1>Welcome to AawazIndia 🇮🇳</h1>

        <p>Rise Your Voice, Share Your Story</p>



        <div className="post-box">

          <h2>Create a Post</h2>


          <h3>
            Posting as: {name || "Please create profile first"}
          </h3>



          <input
            type="file"
            accept="image/*"
            onChange={(e)=>{

              const file = e.target.files[0];

              if(file){

                const reader = new FileReader();

                reader.onloadend = ()=>{

                  setImage(reader.result);

                };


                reader.readAsDataURL(file);

              }

            }}
          />



          <br /><br />



          <textarea
            placeholder="Share your thoughts..."
            value={post}
            onChange={(e)=>setPost(e.target.value)}
          ></textarea>



          <br /><br />



          <button onClick={addPost}>
            Post
          </button>


        </div>





        <div className="feed">


          <h2>Latest Posts</h2>



          {posts.map((item,index)=>(



            <div className="post" key={index}>


              {item.photo && (

                <img
                  src={item.photo}
                  alt="Profile"
                  width="60"
                  height="60"
                  style={{
                    borderRadius:"50%",
                    objectFit:"cover",
                    marginBottom:"10px"
                  }}
                />

              )}



              <h3>{item.name}</h3>


              <button onClick={()=>followUser(item.name)}>

                {following.includes(item.name)
                  ? "Following"
                  : "Follow"}

              </button>



              <p>{item.text}</p>



              {item.image && (

                <img
                  src={item.image}
                  alt="post"
                  width="300"
                />

              )}



              <p>
                ❤️ {item.likes} Likes
              </p>




              <button onClick={()=>likePost(index)}>
                ❤️ Like
              </button>



              <button onClick={()=>deletePost(index)}>
                🗑 Delete
              </button>





              <br /><br />




              <input

                type="text"

                placeholder="Add a comment..."

                value={comments[index] || ""}

                onChange={(e)=>

                  setComments({

                    ...comments,

                    [index]: e.target.value

                  })

                }

              />



              <button onClick={()=>addComment(index)}>

                💬 Add Comment

              </button>





              <div>

                {(item.comments || []).map((c,i)=>(

                  <p key={i}>

                    <b>{c.name}:</b> {c.text}

                  </p>

                ))}


              </div>



            </div>



          ))}



        </div>



      </div>


    </>
  );
}


export default Home;async function addPost() {

  if (name.trim() === "" || post.trim() === "") return;

  const newPost = {
    name: name,
    photo: profilePhoto,
    text: post,
    image: image,
    likes: 0,
    comments: [],
  };

  await addDoc(collection(db, "posts"), newPost);

  setPost("");
  setImage("");

  loadPosts();

}