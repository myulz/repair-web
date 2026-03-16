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
import Button from "@mui/material/Button";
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

const LogoContainer = styled("div")({
  position: "relative",
  height: 40,
  display: "flex",
  alignItems: "center",
  "& img": {
    maxHeight: 40,
  },
});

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
    (isExpanded: boolean) => {
      const expandMenuActionText = "Expand";
      const collapseMenuActionText = "Collapse";

      return (
        <Tooltip
          title={`${
            isExpanded ? collapseMenuActionText : expandMenuActionText
          } menu`}
          enterDelay={1000}
        >
          <div>
            <IconButton
              sx={{ color: "white" }}
              size="small"
              aria-label={`${
                isExpanded ? collapseMenuActionText : expandMenuActionText
              } navigation menu`}
              onClick={handleMenuOpen}
            >
              {isExpanded ? <MenuOpenIcon /> : <MenuIcon />}
            </IconButton>
          </div>
        </Tooltip>
      );
    },
    [handleMenuOpen]
  );

  return (
    <AppBar color="inherit" position="fixed" sx={{ displayPrint: "none" }}>
      <Toolbar
        variant="dense"
        sx={{ backgroundColor: "inherit", mx: { xs: -0.75, sm: -1 } }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            flexWrap: "wrap",
            width: "100%",
          }}
        >
          <Stack direction="row" alignItems="center">
            <Box sx={{ mr: 1 }}>{getMenuIcon(menuOpen)}</Box>
            <Stack direction="row" alignItems="center">
              {logo ? <LogoContainer>{logo}</LogoContainer> : null}
              {title ? (
                <Typography
                  variant="h6"
                  sx={{
                    color: (theme.vars ?? theme).palette.gold.main,
                    fontWeight: "700",
                    ml: 1,
                    whiteSpace: "nowrap",
                    lineHeight: 1,
                    fontFamily: 'var(--font-playfair)',
                    letterSpacing: '0.02em',
                  }}
                >
                  {title}
                </Typography>
              ) : null}
            </Stack>
          </Stack>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ marginLeft: "auto" }}
          >
            <Stack direction="row" alignItems="center">
              <Button
                fullWidth
                variant="contained"
                color="gold"
                sx={{ width: "250px", fontWeight: "bolder", borderRadius: 0 }}
              >
                Thanks, ______
              </Button>
              <IconButton sx={{ color: "white", ml: "10px" }}>
                <AccountCircleIcon />
              </IconButton>
              <IconButton sx={{ color: "white" }} onClick={onLogout}>
                <PowerSettingsNewIcon />
              </IconButton>
            </Stack>
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
