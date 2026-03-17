import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const STORAGE_KEYS = {
  currentUser: "eco_current_user",
  users: "eco_users"
};

const defaultUsers = [
  {
    id: "mock-admin",
    name: "Admin User",
    username: "admin",
    email: "admin@ecoflow.com",
    password: "admin123",
    role: "admin"
  },
  {
    id: "mock-collector",
    name: "Collector User",
    username: "collector",
    email: "collector@ecoflow.com",
    password: "collector123",
    role: "collector"
  },
  {
    id: "mock-user",
    name: "Eco User",
    username: "user",
    email: "user@ecoflow.com",
    password: "user123",
    role: "user"
  }
];

const readJson = (key, fallback) => {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  window.localStorage.setItem(key, JSON.stringify(value));
};

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readJson(STORAGE_KEYS.users, defaultUsers));
  const [currentUser, setCurrentUser] = useState(() => readJson(STORAGE_KEYS.currentUser, null));

  useEffect(() => {
    if (!window.localStorage.getItem(STORAGE_KEYS.users)) {
      writeJson(STORAGE_KEYS.users, defaultUsers);
    }
  }, []);

  useEffect(() => {
    writeJson(STORAGE_KEYS.users, users);
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      writeJson(STORAGE_KEYS.currentUser, currentUser);
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.currentUser);
    }
  }, [currentUser]);

  const signIn = ({ email, password }) => {
    const user = users.find(
      (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password
    );

    if (!user) {
      return { ok: false, message: "Invalid email or password." };
    }

    setCurrentUser(user);
    return { ok: true, user };
  };

  const signUp = ({ username, email, password, role = "user" }) => {
    const normalizedEmail = email.toLowerCase();
    const exists = users.some((item) => item.email.toLowerCase() === normalizedEmail);

    if (exists) {
      return { ok: false, message: "An account with this email already exists." };
    }

    const user = {
      id: `user-${Date.now()}`,
      name: username,
      username,
      email: normalizedEmail,
      password,
      role
    };

    setUsers((prev) => [...prev, user]);
    setCurrentUser(user);
    return { ok: true, user };
  };

  const signOut = () => {
    setCurrentUser(null);
  };

  const updateCurrentUser = (updates) => {
    setCurrentUser((prev) => {
      if (!prev) return prev;
      const nextUser = { ...prev, ...updates };
      setUsers((existing) =>
        existing.map((item) => (item.id === prev.id ? nextUser : item))
      );
      return nextUser;
    });
  };

  const value = {
    users,
    currentUser,
    isAuthenticated: Boolean(currentUser),
    signIn,
    signUp,
    signOut,
    updateCurrentUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
