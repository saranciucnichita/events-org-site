import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
  Stack,
} from "@mui/material";
import {
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  Place as PlaceIcon,
  Category as CategoryIcon,
} from "@mui/icons-material";
import PersonIcon from "@mui/icons-material/Person";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

// Определение типов для статуса события
type EventStatus =
  | "draft"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled"
  | (string & {});

interface EventCardProps {
  category: string;
  town: string;
  organizer: string;
  name: string;
  startTime: string; // Формат ISO или форматированная строка
  duration: string; // Например, "2 часа", "3 дня"
  status: EventStatus;
  estimatedBudget: number;
}

// Set up color/text for status
const getStatusConfig = (status: EventStatus) => {
  const configs: Record<
    EventStatus,
    {
      label: string;
      color: "default" | "primary" | "success" | "warning" | "error";
    }
  > = {
    draft: { label: "Schița", color: "default" },
    confirmed: { label: "Confirmat", color: "primary" },
    in_progress: { label: "In proces", color: "warning" },
    completed: { label: "Completat", color: "success" },
    cancelled: { label: "Anulat", color: "error" },
  };
  return configs[status];
};

export const EventOrganizationCard: React.FC<EventCardProps> = ({
  category,
  town,
  name,
  organizer,
  startTime,
  duration,
  status,
  estimatedBudget,
}: EventCardProps) => {
  const statusConfig = getStatusConfig(status);

  return (
    <Card
      elevation={2}
      sx={{
        maxWidth: 400,
        width: "100%",
        height: "100%",
        borderRadius: 3,
        transition: "transform 0.3s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-1px)",
          boxShadow: 4,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          className="mb-2"
        >
          <Chip
            icon={<CategoryIcon sx={{ fontSize: "1rem !important" }} />}
            label={category}
            variant="outlined"
            size="small"
            sx={{ borderRadius: 1.5, fontWeight: 500 }}
          />
          <Chip
            label={statusConfig.label}
            color={statusConfig.color}
            size="small"
            sx={{
              fontWeight: 600,
              textTransform: "uppercase",
              fontSize: "0.65rem",
            }}
          />
        </Box>

        <Typography
          variant="h6"
          component="h2"
          gutterBottom
          sx={{ fontWeight: 700, lineHeight: 1.3, mb: 2 }}
        >
          {name}
        </Typography>

        <Stack spacing="1.5" className="my-2.5">
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <PersonIcon color="action" fontSize="small" />
            <Typography variant="body2" color="text.secondary">
              Coordonator:{" "}
              <Box
                component="span"
                sx={{ fontWeight: "600", color: "text.primary" }}
              >
                {organizer}
              </Box>
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <PlaceIcon color="action" fontSize="small" />
            <Typography variant="body2" color="text.secondary">
              Oraș:{" "}
              <Box
                component="span"
                sx={{ fontWeight: "600", color: "text.primary" }}
              >
                {town}
              </Box>
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <CalendarIcon color="action" fontSize="small" />
            <Typography variant="body2" color="text.secondary">
              Începutul:{" "}
              <Box component="span" color="text.primary">
                {startTime}
              </Box>
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <TimeIcon color="action" fontSize="small" />
            <Typography variant="body2" color="text.secondary">
              Durata:{" "}
              <Box component="span" color="text.primary">
                {duration}
              </Box>
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 2, borderStyle: "dashed" }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <AccountBalanceIcon
              color="primary"
              fontSize="small"
              sx={{ mr: 1 }}
            />
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", fontWeight: "500" }}
            >
              Buget planificat
            </Typography>
          </Box>
          <Typography
            variant="subtitle1"
            component="span"
            sx={{ fontWeight: 700, color: "primary.main" }}
          >
            {estimatedBudget.toLocaleString()}L
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};
