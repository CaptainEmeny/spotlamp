import Card from "../components/Card.jsx";
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";

export default function StylistPage() {


    const [stylistFound, setStylistFound] = useState("loading");
    const [stylist, setStylist] = useState({});

    const { id } = useParams();

    useEffect(() => {
        async function load() {
          try {
            const promise = await fetch(`/api/stylists/${id}`);

            // Should return 200
            if (!promise.ok) {
              throw new Error(`Request failed with status ${promise.status}`);
            }


            //Parse data
            const data = await promise.json();
            console.log(data.data);
            //Set new states
            setStylist(data.data);
            setStylistFound(true);

          } catch (error) {

            //Log Error
            setStylistFound("error")
            console.log(error);
          }
        }

        load();
      }, [id]);


    if (stylistFound == "loading"){
        <section aria-labelledby="welcome-section" className="welcome text-center">
            <h1>Loading</h1>
        </section>
    }

    if (stylistFound == "error"){
      <section aria-labelledby="welcome-section" className="welcome text-center">
            <h1>Unable to find stylist</h1>
        </section>
    }

  return (
    <>
        <section aria-labelledby="welcome-section" className="welcome text-center">
            <h1>{stylist.name}</h1>
        </section>
        <section aria-labelledby="info-section" className="hero bg-white text-black">
            <div className="container">
                <Card styleNames="stylist-card bg-black text-white p-2">
                    <img
                        className="img-responsive rounded-lg stylist-card-image"
                        src="https://placehold.co/500x500?text=Placeholder+Text"
                        alt="Placeholder portrait"
                        width="500"
                        height="500"
                    />
                    <div className="stylist-card-content">
                        <div>
                            <div className="stylist-card-heading">
                                <h2 className="text-xl">{stylist.name}</h2>
                                <span className="bg-white text-black rounded-xl p-1">{stylist.location}</span>
                            </div>
                            <p>{stylist.bio}</p>
                        </div>
                        <div>
                            <h3>Specialties</h3>
                            <ul className="stylist-specialties">
                                {String(stylist.specialties || "")
                                    .split(",")
                                    .map((specialty) => specialty.trim())
                                    .filter(Boolean)
                                    .map((specialty) => (
                                        <li key={specialty} className="bg-white text-black rounded-xl p-1">
                                            {specialty}
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    </>
  );
}
