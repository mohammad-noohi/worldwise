import { createContext, useContext, useReducer } from "react";
const AuthContext = createContext();

const intitalState = {
  user: null,
  isAuthonicated: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "LOGIN": {
      return { ...state, user: action.payload, isAuthonicated: true };
    }

    case "LOGOUT": {
      return { ...state, user: null, isAuthonicated: false };
    }

    default: {
      return state;
    }
  }
}

const FAKE_USER = {
  name: "Jack",
  email: "jack@example.com",
  password: "qwerty",
  avatar: "https://i.pravatar.cc/100?u=zz",
};

// Custom Auth Provider Component
function AuthProvider({ children }) {
  const [{ user, isAuthonicated }, dispatch] = useReducer(reducer, intitalState);

  function login(email, password) {
    console.log(email, password);
    if (email === FAKE_USER.email && password === FAKE_USER.password) {
      dispatch({ type: "LOGIN", payload: { email, password, avatar: FAKE_USER.avatar } });
    } else {
      throw new Error("Invalid credentials");
    }
  }

  function logout() {
    dispatch({ type: "LOGOUT" });
  }

  return <AuthContext.Provider value={{ user, isAuthonicated, login, logout }}>{children}</AuthContext.Provider>;
}

// Custom Auth Hook
function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error("You used Auth context outside of provider");

  return context;
}

export { AuthProvider, useAuth };

// 5892101062580119 محمد ادریسی  ۱۲۹۶۰۰۰
