"use client";

import * as React from "react";
import Keycloak from "keycloak-js";
import { createKeycloakInstance } from "@/app/lib/keycloak";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";

interface KeycloakContextValue {
  keycloak: Keycloak;
  authenticated: boolean;
}

const KeycloakContext = React.createContext<KeycloakContextValue | null>(null);

export function useKeycloak(): KeycloakContextValue {
  const context = React.useContext(KeycloakContext);
  if (!context) {
    throw new Error("useKeycloak must be used within a KeycloakProvider");
  }
  return context;
}

export default function KeycloakProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const keycloakRef = React.useRef<Keycloak | null>(null);
  const initCalled = React.useRef(false);
  const [authenticated, setAuthenticated] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (initCalled.current) return;
    initCalled.current = true;

    const keycloak = createKeycloakInstance();
    keycloakRef.current = keycloak;

    keycloak
      .init({ onLoad: "login-required" })
      .then((auth) => {
        console.log("Keycloak initialized, authenticated:", auth);
        setAuthenticated(auth);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Keycloak init failed:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          width: "100vw",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!authenticated || !keycloakRef.current) {
    return null;
  }

  return (
    <KeycloakContext.Provider
      value={{ keycloak: keycloakRef.current, authenticated }}
    >
      {children}
    </KeycloakContext.Provider>
  );
}
