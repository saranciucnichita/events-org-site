"use client";

import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Avatar,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material"; // To do - fix barrel imports
import { Mail } from "@mui/icons-material";
import TopBar from "../components/Topbar";
import { form } from "../components/FormDataInterface";

type DialogType = "details" | "modify" | null;

export default function DashboardClient({ user }: { user: form }) {
  const [activeDialog, setActiveDialog] = useState<DialogType>(null);

  const handleClose = () => setActiveDialog(null);

  return (
    <>
      <TopBar LoggedIn />
      <Box sx={{ padding: "2rem", marginTop: "64px" }}>
        <Card sx={{ maxWidth: 275, mx: "auto" }}>
          <Grid container>
            <Grid>
              <CardContent>
                <Typography gutterBottom sx={{ color: "text.secondary", fontSize: 14 }}>
                  User:
                </Typography>
                <Typography variant="h5" component="div">
                  {user.username}
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
                  {user.role || "Client"}
                </Typography>
                <Typography variant="body2">
                  <Mail fontSize="small" /> {user.email}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => setActiveDialog("details")}>
                  Details
                </Button>
                <Button size="small" onClick={() => setActiveDialog("modify")}>
                  Modify profile
                </Button>
              </CardActions>
            </Grid>
            <Grid>
              <Avatar
                alt="Remy Sharp"
                src="/avatar.jpg"
                sx={{ width: 56, height: 56, mt: 1.5 }}
              />
            </Grid>
          </Grid>
        </Card>
      </Box>

      {/* Dynamic MUI Dialog */}
      <Dialog open={activeDialog !== null} onClose={handleClose} fullWidth maxWidth="xs">
        {activeDialog === "details" && (
          <>
            <DialogTitle>Account Details</DialogTitle>
            <DialogContent dividers>
              <Typography>Username: {user.username}</Typography>
              <Typography>Email: {user.email}</Typography>
              <Typography>Role: {user.role || "Client"}</Typography>
              {user.locationId && <Typography>Location ID: {user.locationId}</Typography>}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Close</Button>
            </DialogActions>
          </>
        )}

        {activeDialog === "modify" && (
          <>
            <DialogTitle>Modify Profile</DialogTitle>
            <DialogContent dividers>
              <Typography variant="body2">Editing profile for {user.username}</Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button variant="contained" onClick={handleClose}>
                Save
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
}
