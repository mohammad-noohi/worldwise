import { createContext, useContext, useEffect, useReducer } from "react";
const BASE_URL = "http://localhost:9000";
const CitiesContext = createContext();

// قبلش حتما یه مقایسه بکنم ببینم درست انجام دادم یا نه

const initialState = {
  cities: [],
  isLoading: false,
  currentCity: {},
  error: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "loading": {
      return { ...state, isLoading: action.payload };
    }

    case "cities/loaded": {
      return { ...state, isLoading: false, cities: action.payload };
    }

    case "currentCity/loaded": {
      return { ...state, isLoading: false, currentCity: action.payload };
    }

    case "city/created": {
      return { ...state, isLoading: false, cities: [...state.cities, action.payload], currentCity: action.payload };
    }

    case "city/deleted": {
      return { ...state, isLoading: false, cities: state.cities.filter(city => city.id !== action.payload), currentCity: {} };
    }

    case "rejected": {
      return { ...state, isLoading: false, error: action.payload };
    }

    default:
      console.error("❌ Unknown action type");
      return state;
  }
}

function CitiesProvider({ children }) {
  // state
  const [{ cities, isLoading, currentCity }, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    async function fetchCities() {
      dispatch({ type: "loading", payload: true });
      try {
        const res = await fetch(`${BASE_URL}/cities`);
        const data = await res.json();
        dispatch({ type: "citites/loaded", payload: data });
      } catch (err) {
        dispatch({ type: "rejected", payload: err.message });
      }
    }

    fetchCities();
  }, []);

  async function getCity(id) {
    dispatch({ type: "loading", payload: true });
    try {
      const resp = await fetch(`${BASE_URL}/cities/${id}`);
      const data = await resp.json();
      dispatch({ type: "currentCity/loaded", payload: data });
    } catch (err) {
      dispatch({ type: "rejected", payload: err.message });
    }
  }

  async function createCity(newCity) {
    try {
      dispatch({ type: "loading", payload: true });
      const res = await fetch(`${BASE_URL}/cities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCity),
      });

      if (!res.ok) throw new Error("Cant add new city.something is wrong in form.jsx");

      const data = await res.json();

      dispatch({ type: "city/created", payload: data });
    } catch (err) {
      dispatch({ type: "rejected", payload: err.message });
    }
  }

  async function removeCity(id) {
    dispatch({ type: "loading", payload: true });
    try {
      const resp = await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });

      if (!resp.ok) throw new Error("There was an errro deleting city.");

      dispatch({ type: "city/deleted", payload: id });
    } catch (err) {
      dispatch({ type: "rejected", payload: err.message });
    }
  }

  return <CitiesContext.Provider value={{ cities, isLoading, currentCity, getCity, createCity, removeCity }}>{children}</CitiesContext.Provider>;
}

function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined) throw new Error("you use citiesContext outside of provider");
  return context;
}

export { CitiesProvider, useCities };
