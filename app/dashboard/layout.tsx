"use client";
import useMediaQuery from "@mui/material/useMediaQuery";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import DashboardHeader from "@/app/ui/dashboard/DashboardHeader";
import * as React from "react";
import Image from "next/image";
import { useTheme } from "@mui/material/styles";
import DashboardSidebar from "../ui/dashboard/DashboardSidebar";
import { useKeycloak } from "@/app/ui/context/KeycloakContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  const { keycloak } = useKeycloak();

  const [isDesktopNavigationExpanded, setIsDesktopNavigationExpanded] =
    React.useState(true);
  const [isMobileNavigationExpanded, setIsMobileNavigationExpanded] =
    React.useState(false);

  const isOverMdViewport = useMediaQuery(theme.breakpoints.up("md"));

  const isNavigationExpanded = isOverMdViewport
    ? isDesktopNavigationExpanded
    : isMobileNavigationExpanded;

  const setIsNavigationExpanded = React.useCallback(
    (newExpanded: boolean) => {
      if (isOverMdViewport) {
        setIsDesktopNavigationExpanded(newExpanded);
      } else {
        setIsMobileNavigationExpanded(newExpanded);
      }
    },
    [
      isOverMdViewport,
      setIsDesktopNavigationExpanded,
      setIsMobileNavigationExpanded,
    ]
  );

  const handleToggleHeaderMenu = React.useCallback(
    (isExpanded: boolean) => {
      setIsNavigationExpanded(isExpanded);
    },
    [setIsNavigationExpanded]
  );

  const handleLogout = React.useCallback(() => {
    keycloak.logout({
      redirectUri: window.location.origin,
    }).catch((err: unknown) => {
      console.error("Logout failed", err);
    });
  }, [keycloak]);

  const layoutRef = React.useRef<HTMLDivElement>(null);

  return (
    <Box
      ref={layoutRef}
      sx={{
        position: "relative",
        display: "flex",
        overflow: "hidden",
        height: "100%",
        width: "100%",
      }}
    >
      <DashboardHeader
        logo={
          <Image src="/logospiral.png" alt="spiral" width={39} height={37} />
        }
        title="Repair Web"
        menuOpen={isNavigationExpanded}
        onToggleMenu={handleToggleHeaderMenu}
        onLogout={handleLogout}
      />
      <DashboardSidebar
        expanded={isNavigationExpanded}
        setExpanded={setIsNavigationExpanded}
      />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minWidth: 0,
        }}
      >
        <Toolbar sx={{ displayPrint: "none" }} />
        <Box
          component="main"
          sx={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            overflow: "auto",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
