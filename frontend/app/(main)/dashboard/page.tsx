// app/dashboard/page.tsx
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Box, CircularProgress } from "@mui/material";
import { getAccountData, getEventsByUser } from "../../actions";
import DashboardClient from "./DashboardClient";

async function DashboardContent() {
  const user = await getAccountData();

  if (!user) {
    redirect("/login");
  }
  console.log("Retrieved user: ", user.id);

  const events = await getEventsByUser(user.id);
  return <DashboardClient user={user} events={events} />;
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
          <CircularProgress />
        </Box>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
