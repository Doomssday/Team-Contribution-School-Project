import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const API_BASE = (import.meta as any).env.VITE_API_URL ?? "http://localhost:5108";

export const useRegisterLogic = () => {
  const auth = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [permissions, setPermissions] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'error' | null>(null);
  const [loading, setLoading] = useState(false);

  const hasStoredToken = Boolean(localStorage.getItem('token') || sessionStorage.getItem('token'));
  
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setMessageType(null);

    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-User-Permission": auth.user?.permissions ?? "",
        },
        body: JSON.stringify({ name, email, password, role, permissions, birthdate }),
      });

      const text = await res.text();
      let data: any;
      try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }

      if (!res.ok) {
        setMessage(data?.message ?? `Server error: ${res.status}`);
        setMessageType('error');
        setLoading(false);
        return;
      }

      setMessage(data?.message ?? "User created successfully.");
      setMessageType('success');
      setName("");
      setEmail("");
      setPassword("");
      setRole("USER");
      setPermissions("");
      setBirthdate("");
    } catch (err: any) {
      setMessage(err?.message ?? "An error occurred.");
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  }, [name, email, password, role, permissions, birthdate, auth.user?.permissions]);

  return {
    // State
    name,
    email,
    password,
    role,
    permissions,
    birthdate,
    message,
    messageType,
    loading,
    hasStoredToken,
    // Setters
    setName,
    setEmail,
    setPassword,
    setRole,
    setPermissions,
    setBirthdate,
    // Functions
    handleSubmit,
  };
};
