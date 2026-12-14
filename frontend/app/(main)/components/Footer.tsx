"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Divider from "@mui/material/Divider";

import IconButton from "@mui/material/IconButton";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import EmailIcon from "@mui/icons-material/Email";

export default function Footer() {
  const footerLinks = [
    { label: "Promo", url: "/promotions" },
    { label: "Contest", url: "/contests" },
    { label: "Delivery", url: "/shipping" },
    { label: "Policy", url: "/policy" },
    { label: "QA", url: "/qa" },
  ];

  return (
    <>
      {" "}
      {/* color transition */}
      <Box
        sx={(theme) => ({
          background: "linear-gradient(to bottom, #ffffff, #f9f2f8)",
          ...theme.applyStyles('dark', {
              background: "linear-gradient(to bottom, var(--mui-palette-background-default), #1e1e2f)",
            }),
            height: "20px",
        })}
      />
      <Stack
        direction={{ xs: "column", sm: "row" }}
          sx={(theme) => ({
            backgroundColor: '#f9f2f8',
            ...theme.applyStyles('dark', {
              backgroundColor: '#1e1e2f',
            }),
          justifyContent: "space-evenly",
          alignItems: "flex-start",
        })}
      >
        <Box
          sx={{
            display: "grid",
            justifyItems: "start",
            gap: 1,
            p: { sm: 0.5, md: 1, xs: 1, lg: 2 },
          }}
        >
          <Typography variant="h5" component="div">
            News
          </Typography>
          {footerLinks.map((item) => (
            <Link
              key={item.label}
              href={item.url}
              underline="hover"
              variant="subtitle2"
            >
              {item.label}
            </Link>
          ))}
        </Box>
        <Divider
          orientation="vertical"
          variant="middle"
          sx={{ borderColor: "#d1bef1" }}
          flexItem
        />
        <Box
          sx={{
            display: "grid",
            p: { xs: 1, md: 2, lg: 2 },
            gap: 1,
          }}
        >
          <Typography variant="h5" component="div" sx={{ mb: 0 }}>
            Message
          </Typography>
          <Typography variant="caption" component="div" sx={{ mb: 1 }}>
            Monthly
            <EmailIcon sx={{ paddingLeft: 1 }} />
          </Typography>
          <TextField
            fullWidth
            id="outlined-basic"
            label="Email"
            variant="outlined"
            sx={{ input: { color: "inherit" } }}
          />
        </Box>
      </Stack>
      {/* color transition */}
      <Box
        sx={(theme) => ({
          background: "linear-gradient(to bottom, #f9f2f8, #fceffa)",
          ...theme.applyStyles('dark', {
              background: "linear-gradient(to bottom, #1e1e2f, #1d1d2b)",
            }),
          height: "20px",
        })}
      />
      <Box
        component="footer"
        sx={(theme) => ({
          backgroundColor: "#fceffa",
          ...theme.applyStyles('dark', {
              backgroundColor: '#1d1d2b',
            }),
          py: 0.5,
          px: 0.5,
          my: 0,
          
        })}
      >
        <Container sx={{ backgroundColor: "inherit" }}>
          <Stack direction="row" spacing={1} sx={{ justifyContent: "center" }}>
            <IconButton
              color="inherit"
              aria-label="twitter"
              href="https://x.com/event"
            >
              <XIcon />
            </IconButton>
            <IconButton
              color="inherit"
              aria-label="instagram"
              href="https://www.instagram.com/event"
            >
              <InstagramIcon />
            </IconButton>
            <IconButton
              color="inherit"
              aria-label="facebook"
              href="https://www.facebook.com/event"
            >
              <FacebookIcon />
            </IconButton>
          </Stack>
          <Typography variant="body1" align="center">
            Pentru toti
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block" }}
            align="center"
          >
            {"Copyright © "}
            <Link color="inherit" href="/">
              EVENT
            </Link>{" "}
            {"2026"}
            <div>
              Fonts made from{" "}
              <a href="http://www.onlinewebfonts.com">Web Fonts</a> are licensed
              by CC BY 4.0
            </div>
          </Typography>
        </Container>
      </Box>
    </>
  );
}
