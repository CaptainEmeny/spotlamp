import Card from "../components/Card.jsx"
import people from "../assets/people.svg"
import { useState, useEffect } from "react";


export default function AccountLanding() {

const [username, setUsername] = useState("");

useEffect(() => {
  async function loadUsername() {
    try {
      const response = await fetch("/api/auth/me", {
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error("Failed to retrieve user");
      }

      const data = await response.json();

      setUsername(data.username);

    } catch (error) {
      console.error("Error loading username:", error);
    }
  }

  loadUsername();
}, []);

  return (  
    <>
    <section aria-labelledby="welcome-section" className="welcome text-center">
        <h1>Welcome back {username || "User"}!</h1>
    </section>

    <section aria-labelledby="info-section" className="hero bg-white text-black">
      <h1 className="text-center"> You have 1 appointment coming up</h1>

    <Card styleNames= "bg-black text-white">
            <h2>The Smelly Salon</h2>
            <img src={people} alt="Booking Icon" className="img-responsive med"/>
            <h3>Fitchburg, MA</h3>
            <h4>Specialties: curl iron, bald spots </h4>
            <h4>Bio: Awesome salon. Give money!!</h4>
            <p>January 6, 2027 | 3:00PM | Status: Confirmed</p>
    </Card>

    <button className="btn user-btn btn-blue rounded-md border" >Update Appointment Details</button>
    <button className="btn user-btn btn-blue rounded-md border" >Cancel Appointment</button>

      <div className="grid-2"></div>
      
    </section>

    </>
    ); 
}

