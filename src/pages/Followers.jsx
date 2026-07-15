import Navbar from "../components/Navbar";

function Followers() {

  const followers =
    JSON.parse(localStorage.getItem("followers")) || [];

  return (
    <>
      <Navbar />

      <div className="home">

        <h1>👥 Followers</h1>

        {followers.length === 0 ? (

          <p>No Followers Yet</p>

        ) : (

          followers.map((user, index) => (

            <div className="post" key={index}>
              <h3>{user}</h3>
            </div>

          ))

        )}

      </div>

    </>
  );

}

export default Followers;