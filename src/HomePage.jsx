import TeamCard from "./TeamCard";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const team = {
    name: "Alpha Team",
    members: ["John", "Sara", "Mike"],
    avatar: "https://i.pravatar.cc/100"
  };
  const navigate = useNavigate();
  

  return (
  <div className="home-container">
    <div className="frame">

 
  <div className="top-buttons">
    <button>Raw Materials</button>
    <button>Marketing</button>
    <button>Automation Level</button>
  </div>

  <TeamCard team={team} />

  
  <div className="top-right-buttons">
    <button>HomeScreen</button>
    <button>Market</button>
    <button onClick={() => navigate("/inventory")}>Inventory</button>
  </div>

</div>
  </div>
);
}

export default HomePage;