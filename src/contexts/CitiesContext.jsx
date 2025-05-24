import { createContext, useContext, useState, useEffect } from "react";

// This is global remote state data because we handle it by context API which can access in whole of application and use useEffect and fetch to recive data from remote API

const BASE_URL = "http://localhost:9000";

const CitiesContext = createContext();

function CitiesProvider({ children }) {
  // state management
  const [cities, setCitites] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentCity, setCurrentCity] = useState({});

  useEffect(() => {
    async function fetchCities() {
      try {
        setIsLoading(true);
        const res = await fetch(`${BASE_URL}/cities`);
        const data = await res.json();
        setCitites(data);
      } catch (err) {
        console.log("There was an error to loading cities ...", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchCities();
  }, []);

  async function getCity(id) {
    try {
      setIsLoading(true);
      const resp = await fetch(`${BASE_URL}/cities/${id}`);
      const data = await resp.json();
      setCurrentCity(data);
    } catch (err) {
      console.log("Can't get city data", err);
    } finally {
      setIsLoading(false);
    }
  }

  async function createCity(newCity) {
    try {
      setIsLoading(true);
      const res = await fetch(`${BASE_URL}/cities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCity),
      });

      if (!res.ok) throw new Error("Cant add new city.something is wrong in form.jsx");

      const data = await res.json();
      // we update the cities manualy ( or use react query)
      setCitites(cities => [...cities, data]);
    } catch (err) {
      console.err(err);
    } finally {
      setIsLoading(false);
    }
  }

  async function removeCity(id) {
    try {
      setIsLoading(true);
      const resp = await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });

      if (!resp.ok) throw new Error("There was an errro deleting city.");

      // we updata the cities manually but we do this with react query
      setCitites(cities => cities.filter(city => city.id !== id));
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  }

  return <CitiesContext.Provider value={{ cities, isLoading, currentCity, getCity, createCity, removeCity }}>{children}</CitiesContext.Provider>;
}

// Custom Hook to use Cities Context
function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined) throw new Error("you use citiesContext outside of provider");
  return context;
}

export { CitiesProvider, useCities };

/* 

1. create a context
2. define a provider component => state management & useEffect , ... and passed value
3. define custom hook to use this context every where that we want.

*/
