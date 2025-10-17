import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function SignOut() {
  const navigate = useNavigate();

  useEffect(() => {
    // Attempt sign out then always redirect to /login
    signOut(auth)
      .catch(() => {
        // ignore errors and redirect anyway
      })
      .finally(() => {
        navigate("/login", { replace: true });
      });
  }, [navigate]);

  // Optionally render a message or null while redirecting
  return null;
}