import { useMemo, useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {

  const [query, setQuery] = useState("");
  const [stylists, setStylists] = useState([]);

  //Fetch the list of Stylists from the API
  useEffect(() => {

    const findStylists = async () => {
      
      try {

        const promise = await fetch("/api/stylists");
        if (!promise.ok){ 
          throw new Error(`Attempted to find stylists, recieved code ${promise.status}`)
        }

        const data = await promise.json();
        console.log(data.data);
        setStylists(data.data);

      } catch (error){
        console.log(error);
      }
    }
    findStylists();
  },[])

  // Lowercase and trim the typed text
  const searchText = query.toLowerCase().trim();

  // Dropdown is open whenever there is text in the box
  const isOpen = searchText !== "";

  // Filter by name, location, or any specialty
  const filteredStylists = useMemo(() => {
    if (searchText === "") return [];

    return stylists.filter(
      (stylist) =>
        stylist.name.toLowerCase().includes(searchText) ||
        stylist.location.toLowerCase().includes(searchText) ||
        stylist.specialties.toLowerCase().includes(searchText)
    );
  }, [searchText]);

  return (
    <header>
          <div className="navbar sticky">
            <nav className="nav-left" aria-label="Main">
              <b>Spotlight</b>
              <NavLink to="/">Home</NavLink>
              <NavLink to="/services">Services</NavLink>
            </nav>

            <div className="search-wrapper nav-center" role="search">
              <input
                type="text"
                id="stylist-search"
                placeholder="Search stylists or services..."
                className="input-control border"
                autoComplete="off"
                role="combobox"
                aria-expanded={isOpen}
                aria-controls="search-results"
                aria-autocomplete="list"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <ul
                id="search-results"
                className="search-results rounded-lg"
                role="listbox"
                aria-label="Search results"
                hidden={!isOpen}
              >
                {isOpen &&
                  (filteredStylists.length === 0 ? (
                    <li role="option" aria-disabled="true" aria-selected="false">
                      No stylists found
                    </li>
                  ) : (
                    filteredStylists.map((stylist) => (
                      <li key={stylist.id} role="option" aria-selected="false">
                        <a
                          href={stylist.profilePage}
                          onClick={() => setQuery("")}
                        >
                          <strong>{stylist.name}</strong>
                          <span>
                            {stylist.location} - {stylist.specialties}
                          </span>
                        </a>
                      </li>
                    ))
                  ))}
              </ul>
            </div>

            <nav className="nav-right" aria-label="login-register">
              <NavLink to="/login" className="text-white">
                Login
              </NavLink>
              <button className="btn btn-white rounded-xl border">
                <NavLink to="/register" className="text-black">
                  User Registration
                </NavLink>
              </button>
              <button className="btn btn-white rounded-xl border">
                <NavLink to="/stylist-register" className="text-black">
                  Stylist Registration
                </NavLink>
              </button>
            </nav>
          </div>
        </header>
  )

}
