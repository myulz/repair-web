import * as React from "react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Toolbar from "@mui/material/Toolbar";
import BusinessIcon from "@mui/icons-material/Business";
import PsychologyIcon from "@mui/icons-material/Psychology";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import VideogameAssetIcon from '@mui/icons-material/VideogameAsset';
import AppsIcon from "@mui/icons-material/Apps";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import SchoolIcon from "@mui/icons-material/School";
import PublicIcon from "@mui/icons-material/Public";
import DashboardSidebarContext from "../context/DashboardSidebarContext";
import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from "../constants";
import { getDrawerWidthTransitionMixin } from "../mixins";
import ListItem from "@mui/material/ListItem";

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
            <ListItem>
              <ListItemAvatar>
                <PsychologyIcon />
              </ListItemAvatar>
              <ListItemText primary="Thought" />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <AppsIcon />
              </ListItemAvatar>
              <ListItemText primary="Apps" />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <SchoolIcon />
              </ListItemAvatar>
              <ListItemText primary="Link Library" secondary="" />
            </ListItem>
                        <ListItem>
              <ListItemAvatar>
                <VideogameAssetIcon />
              </ListItemAvatar>
              <ListItemText primary="Games"/>
            </ListItem>
            {/* {["Inbox", "Starred", "Send email", "Drafts"].map((text) => (
              <ListItem key={text}>
                <ListItemAvatar>
                  <BusinessIcon />
                </ListItemAvatar>
                <ListItemText
                  primary="Photos"
                  secondary="App or Website Link"
                />
              </ListItem>
            ))} */}
            <ListItem>
              <ListItemAvatar>
                <TravelExploreIcon />
              </ListItemAvatar>
              <ListItemText
                primary="Watchdog"

              />
            </ListItem>
            <ListItem>
              <ListItemAvatar>
                <PublicIcon />
              </ListItemAvatar>
              <ListItemText
                primary="Map"
              />
            </ListItem>
          </List>
        </Box>
      </React.Fragment>
    ),
    [mini, hasDrawerTransitions, isFullyExpanded, expandedItemIds, "pathname"]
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
