"use client";
import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import useScrollTrigger from "@mui/material/useScrollTrigger";

function ElevationScroll(props) {
  const { children } = props;
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  return React.cloneElement(children, {
    elevation: trigger ? 4 : 0,
  });
}

export default function HideAppBar(props) {
  return (
    <ElevationScroll {...props}>
      <AppBar>
        <Toolbar>
          <Typography variant="h6">Titlu Aplicație lorem500</Typography>
        </Toolbar>
      </AppBar>
    </ElevationScroll>
  );
}
