import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiAppBar from "@mui/material/AppBar";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import Stack from "@mui/material/Stack";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";

const AppBar = styled(MuiAppBar)(({ theme }) => ({
  borderWidth: 0,
  borderBottomWidth: 1,
  borderStyle: "solid",
  borderColor: "rgba(255, 255, 255, 0.12)",
  boxShadow: "none",
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: "rgba(10, 10, 10, 0.92)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
}));

export interface DashboardHeaderProps {
  logo?: React.ReactNode;
  title?: string;
  menuOpen: boolean;
  onToggleMenu: (open: boolean) => void;
  onLogout?: () => void;
}

export default function DashboardHeader({
  logo,
  title,
  menuOpen,
  onToggleMenu,
  onLogout,
}: DashboardHeaderProps) {
  const theme = useTheme();

  const handleMenuOpen = React.useCallback(() => {
    onToggleMenu(!menuOpen);
  }, [menuOpen, onToggleMenu]);

  const getMenuIcon = React.useCallback(
    (isExpanded: boolean) => (
      <Tooltip
        title={`${isExpanded ? "Collapse" : "Expand"} menu`}
        enterDelay={1000}
      >
        <div>
          <IconButton
            sx={{ color: "rgba(255,255,255,0.7)" }}
            size="small"
            aria-label={`${isExpanded ? "Collapse" : "Expand"} navigation menu`}
            onClick={handleMenuOpen}
          >
            {isExpanded ? <MenuOpenIcon /> : <MenuIcon />}
          </IconButton>
        </div>
      </Tooltip>
    ),
    [handleMenuOpen]
  );

  return (
    <AppBar color="inherit" position="fixed" sx={{ displayPrint: "none" }}>
      <Toolbar sx={{ height: 64, minHeight: "64px !important", px: { xs: 2, sm: 3 } }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ width: "100%" }}
        >
          {/* Left: menu toggle + logo + title */}
          <Stack direction="row" alignItems="center" spacing={1}>
            {getMenuIcon(menuOpen)}
            {logo && (
              <Box sx={{ display: "flex", alignItems: "center", ml: 0.5 }}>
                {logo}
              </Box>
            )}
            {title && (
              <Typography
                variant="h6"
                sx={{
                  color: (theme.vars ?? theme).palette.primary.main,
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                  lineHeight: 1,
                  ml: 0.5,
                }}
              >
                {title}
              </Typography>
            )}
          </Stack>

          {/* Right: support button + icons */}
          <Stack direction="row" alignItems="center" spacing={1}>
            {/* <Box
              component="a"
              href="#"
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid",
                // borderRadius:"9999px",
                borderColor: "primary.main",
                bgcolor: "transparent",
                color: "primary.main",
                px: 2.5,
                py: 0.75,
                fontSize: "0.75rem",
                fontWeight: 800,
                textDecoration: "none",
                cursor: "pointer",
                transition: "background-color 0.2s, color 0.2s",
                "&:hover": {
                  bgcolor: "primary.main",
                  color: "#0a0a0a",
                },
              }}
            >
              Thanks, ______
            </Box> */}
            <IconButton sx={{ color: "rgba(255,255,255,0.7)" }}>
              <AccountCircleIcon />
            </IconButton>
            <IconButton sx={{ color: "rgba(255,255,255,0.7)" }} onClick={onLogout}>
              <PowerSettingsNewIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
