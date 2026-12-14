"use client";

import { useState, useRef, ChangeEvent } from "react";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Avatar from "@mui/material/Avatar";
import { requestDelete } from "../../actions";
import { Mail } from "@mui/icons-material";
import TopBar from "../components/Topbar";
import { form, eventdata } from "../components/FormDataInterface";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import { redirect } from "next/navigation";
import { EventOrganizationCard } from "./CardComponent";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { uploadImageAction } from "../../uploadImageAction";
import { useRouter } from "next/navigation";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";

type DialogType = "details" | "modify" | "delete" | "add" | null;

const handleDelete = async (id: number) => {
  console.log("Sending delete request: ", id);
  const result = await requestDelete(id);
  if (result.success) {
    redirect("/");
  } else console.error(result.error);
  return;
};

export default function DashboardClient({
  user,
  events,
}: {
  user: form;
  events: eventdata[];
}) {
  /** Log received data to browser
    useEffect(() => {
    console.log(user);
  }, [user])*/

  const router = useRouter();
  const [activeDialog, setActiveDialog] = useState<DialogType>(null);

  const handleClose = () => setActiveDialog(null);
  const handleRequestDelete = () => setActiveDialog("delete");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file); // Ensure "file" matches the field name expected in uploadImageAction

    const url = await uploadImageAction(formData, user.id);
    if (!url) {
      alert("Upload failed");
    }
    router.refresh();
    // Reset input so the same file can be re-selected if needed
    e.target.value = "";
  };
  return (
    <>
      <TopBar LoggedIn />
      <Box sx={{ padding: "2rem", marginTop: "64px" }}>
        <Card sx={{ maxWidth: "fit-content", mx: "auto" }}>
          <Grid container>
            <Grid>
              <CardContent>
                <Typography variant="h5" component="div">
                  {user.username}
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
                  {user.role || "Client"}
                </Typography>
                <Typography variant="body2">
                  <Mail fontSize="small" /> {user.email}
                </Typography>
                <Typography variant="body2">
                  <LocationPinIcon fontSize="small" />{" "}
                  {user.location?.name || "Unknown"}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => setActiveDialog("details")}>
                  Detalii
                </Button>
                <Button size="small" onClick={() => setActiveDialog("modify")}>
                  Modificare
                </Button>
              </CardActions>
            </Grid>
            <Grid>
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleFileChange}
                />
                <Tooltip title="Customize your avatar" arrow>
                  <IconButton
                    onClick={handleAvatarClick}
                    sx={{ p: 0, mt: 1.5 }}
                  >
                    <Avatar
                      alt={user.username || "user"}
                      src={`/avatars/${user.id}`}
                      sx={{ width: 56, height: 56, mt: 1.5 }}
                    />
                  </IconButton>
                </Tooltip>
              </>
            </Grid>
          </Grid>
        </Card>
      </Box>

      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Grid container spacing={3}>
          {events.length === 0 ? (
            <Typography variant="overline" sx={{ m: "auto" }}>
              Nu planificate evenimenturi in moment dat
            </Typography>
          ) : (
            <>
              {events.map((event) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }} key={event.id}>
                  <EventOrganizationCard
                    category={event.category?.name ?? "Fara categorie"}
                    town={event.location?.name ?? event.address}
                    name={event.name}
                    organizer={event.organizer?.username ?? "Nu disponibil"}
                    startTime={new Date(event.startTime).toLocaleString(
                      "ru-RU",
                      {
                        dateStyle: "medium",
                        timeStyle: "short",
                      },
                    )}
                    duration={
                      event.duration ? `${event.duration} min.` : "Neindicat"
                    }
                    status={event.status}
                    estimatedBudget={Number(event.estimatedBudget ?? 0)}
                  />
                </Grid>
              ))}
            </>
          )}
        </Grid>
      </Box>

      <Box sx={{ height: 320, transform: "translateZ(0px)", flexGrow: 1 }}>
        <IconButton
          onClick={() => setActiveDialog("add")}
          sx={{ position: "absolute", bottom: 16, right: 16 }}
        >
          <SpeedDialIcon color="primary" />
        </IconButton>
      </Box>

      <Dialog
        open={activeDialog !== null}
        onClose={handleClose}
        fullWidth
        maxWidth="xs"
      >
        {activeDialog === "details" && (
          <>
            <DialogTitle>Cont detalii:</DialogTitle>
            <DialogContent dividers>
              <Typography>Username: {user.username}</Typography>
              <Typography>Email: {user.email}</Typography>
              <Typography>Rol: {user.role || "Client"}</Typography>
              {user.locationId && (
                <Typography>Locația: {user.location?.name}</Typography>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Close</Button>
            </DialogActions>
          </>
        )}

        {activeDialog === "modify" && (
          <>
            <DialogTitle>Modificare</DialogTitle>
            <DialogContent dividers>
              <Typography variant="body2">
                Editing profile for {user.username}
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button variant="contained" onClick={handleClose}>
                Salva
              </Button>
              <Button color="error" onClick={handleRequestDelete}>
                Șterge profilul
              </Button>
            </DialogActions>
          </>
        )}

        {activeDialog === "delete" && (
          <>
            <DialogTitle>Atenție!</DialogTitle>
            <DialogContent dividers>
              <Typography>Sunteți siguri?</Typography>
              <Typography variant="button">
                Daca aveti evenimente in lista, nu puteți sa ștergeți
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose} variant="contained">
                Nu
              </Button>
              <Button
                disabled={events.length !== 0}
                onClick={() => handleDelete(user.id)}
                color="error"
              >
                Da, șterge contul meu
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
}
