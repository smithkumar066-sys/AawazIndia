import Navbar from "../components/Navbar";

function Following() {

  const following =
    JSON.parse(localStorage.getItem("following")) || [];

  return (
    <>
      <Navbar />

      <div className="home">

        <h1>➕ Following</h1>

        {following.length === 0 ? (

          <p>Not Following Anyone</p>

        ) : (

          following.map((user, index) => (

            <div className="post" key={index}>
              <h3>{user}</h3>
            </div>

          ))

        )}

      </div>

    </>
  );

}

export default Following;