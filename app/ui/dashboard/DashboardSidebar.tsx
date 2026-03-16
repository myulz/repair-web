import * as React from "react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Toolbar from "@mui/material/Toolbar";
import EditRoadIcon from '@mui/icons-material/EditRoad';
import PsychologyIcon from "@mui/icons-material/Psychology";
import LoyaltyIcon from '@mui/icons-material/Loyalty';
import GamepadIcon from '@mui/icons-material/Gamepad';
import VideocamIcon from '@mui/icons-material/Videocam';
import SchoolIcon from "@mui/icons-material/School";
import Diversity3Icon from '@mui/icons-material/Diversity3';
import PublicIcon from "@mui/icons-material/Public";
import DashboardSidebarContext from "../context/DashboardSidebarContext";
import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from "../constants";
import { getDrawerWidthTransitionMixin } from "../mixins";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import ListItemAvatar from "@mui/material/ListItemAvatar";

export interface DashboardSidebarProps {
  expanded?: boolean;
  setExpanded: (expanded: boolean) => void;
  disableCollapsibleSidebar?: boolean;
}

export default function DashboardSidebar({
  expanded = true,
  setExpanded,
  disableCollapsibleSidebar = false,
}: DashboardSidebarProps) {
  const theme = useTheme();

  const [expandedItemIds, setExpandedItemIds] = React.useState<string[]>([]);

  const isOverSmViewport = useMediaQuery(theme.breakpoints.up("sm"));
  const isOverMdViewport = useMediaQuery(theme.breakpoints.up("md"));

  const [isFullyExpanded, setIsFullyExpanded] = React.useState(expanded);
  const [isFullyCollapsed, setIsFullyCollapsed] = React.useState(!expanded);

  React.useEffect(() => {
    if (expanded) {
      const drawerWidthTransitionTimeout = setTimeout(() => {
        setIsFullyExpanded(true);
      }, theme.transitions.duration.enteringScreen);

      return () => clearTimeout(drawerWidthTransitionTimeout);
    }

    setIsFullyExpanded(false);

    return () => {};
  }, [expanded, theme.transitions.duration.enteringScreen]);

  React.useEffect(() => {
    if (!expanded) {
      const drawerWidthTransitionTimeout = setTimeout(() => {
        setIsFullyCollapsed(true);
      }, theme.transitions.duration.leavingScreen);

      return () => clearTimeout(drawerWidthTransitionTimeout);
    }

    setIsFullyCollapsed(false);

    return () => {};
  }, [expanded, theme.transitions.duration.leavingScreen]);

  const mini = !disableCollapsibleSidebar && !expanded;

  const handlePageItemClick = React.useCallback(
    (itemId: string, hasNestedNavigation: boolean) => {
      if (hasNestedNavigation && !mini) {
        setExpandedItemIds((previousValue) =>
          previousValue.includes(itemId)
            ? previousValue.filter(
                (previousValueItemId) => previousValueItemId !== itemId
              )
            : [...previousValue, itemId]
        );
      } else if (!isOverSmViewport && !hasNestedNavigation) {
        setExpanded(false);
      }
    },
    [mini, setExpanded, isOverSmViewport]
  );

  const hasDrawerTransitions =
    isOverSmViewport && (!disableCollapsibleSidebar || isOverMdViewport);

  const pathname = usePathname();

  const navItems = [
    { label: "Apps", icon: <GamepadIcon />, href: "/dashboard" },
    { label: "Notes", icon: <EditRoadIcon />, href: "/dashboard/notes" },
    { label: "Drive", icon: <SchoolIcon />, href: "/dashboard/drive" },
    { label: "Forums", icon: <Diversity3Icon />, href: "/dashboard/study" },
    { label: "Media", icon: <VideocamIcon />, href: "/dashboard/media" },
    { label: "Map", icon: <PublicIcon />, href: "/dashboard/map" },
    { label: "Store", icon: <LoyaltyIcon />, href: "/dashboard/store" },
  ];

  const getDrawerContent = React.useCallback(
    () => (
      <React.Fragment>
        <Toolbar variant="dense" />
        <Box
          component="nav"
          sx={{
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            overflow: "auto",
            scrollbarGutter: "auto",
            overflowX: "hidden",
            pt: 0,
            [`& .MuiSvgIcon-root`]: {
              color: "white",
            },
          }}
        >
          <List
            dense
            sx={{
              padding: 0.5,
              mb: 4,
              width: "300px",
              bgcolor: "1E1E1E",
              [`& .MuiListSubheader-root `]: {
                backgroundColor: "#1E1E1E",
                color: "rgba(255, 255, 255, 0.64)",
              },
            }}
            subheader={
              <ListSubheader component="div" id="nested-list-subheader">
                Site Directory
              </ListSubheader>
            }
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <ListItem key={item.label} disablePadding>
                  <ListItemButton
                    component={Link}
                    href={item.href}
                    selected={isActive}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "rgba(255, 200, 0, 0.12)",
                        color: "#ffc800",
                        "& .MuiSvgIcon-root": { color: "#ffc800" },
                        "&:hover": {
                          backgroundColor: "rgba(255, 200, 0, 0.2)",
                        },
                      },
                    }}
                  >
                    <ListItemAvatar>{item.icon}</ListItemAvatar>
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>
      </React.Fragment>
    ),
    [mini, hasDrawerTransitions, isFullyExpanded, expandedItemIds, pathname, navItems]
  );

  const getDrawerSharedSx = React.useCallback(
    (isTemporary: boolean) => {
      const drawerWidth = mini ? MINI_DRAWER_WIDTH : DRAWER_WIDTH;

      return {
        displayPrint: "none",
        width: drawerWidth,
        flexShrink: 0,
        ...getDrawerWidthTransitionMixin(expanded),
        ...(isTemporary ? { position: "absolute" } : {}),
        [`& .MuiDrawer-paper`]: {
          //   position: 'absolute',
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundImage: "none",
          backgroundColor: "#1E1E1E",
          ...getDrawerWidthTransitionMixin(expanded),
        },
      };
    },
    [expanded, mini]
  );

  const sidebarContextValue = React.useMemo(() => {
    return {
      onPageItemClick: handlePageItemClick,
      mini,
      fullyExpanded: isFullyExpanded,
      fullyCollapsed: isFullyCollapsed,
      hasDrawerTransitions,
    };
  }, [
    handlePageItemClick,
    mini,
    isFullyExpanded,
    isFullyCollapsed,
    hasDrawerTransitions,
  ]);

  return (
    <DashboardSidebarContext.Provider value={sidebarContextValue}>
      <Drawer
        variant="permanent"
        sx={{
          display: "block",
          ...getDrawerSharedSx(false),
        }}
      >
        {getDrawerContent()}
      </Drawer>
    </DashboardSidebarContext.Provider>
  );
}
