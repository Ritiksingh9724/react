import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");

    alert("Logout Successful");

    navigate("/");
  };

  return (
    <div className="home">
      <h1>Welcome to My Website </h1>

      <p>You are successfully logged in.</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Home;