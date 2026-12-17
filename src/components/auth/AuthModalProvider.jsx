import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AuthModalContext } from "../../context/authModalContext";
import AuthModal from "./AuthModal";

export default function AuthModalProvider({ children }) {
  const [mode, setMode] = useState(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("reset")) setMode("reset");
  }, [searchParams]);

  function openAuth(nextMode = "login") {
    setMode(nextMode);
  }

  function closeAuth() {
    setMode(null);
  }

  return (
    <AuthModalContext.Provider value={{ mode, openAuth, closeAuth }}>
      {children}
      {mode && (
        <AuthModal
          key={`${mode}-${searchParams.get("reset") || ""}`}
          mode={mode}
          onClose={closeAuth}
          onSwitch={openAuth}
        />
      )}
    </AuthModalContext.Provider>
  );
}
