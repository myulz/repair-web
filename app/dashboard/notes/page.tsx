import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function NotesPage() {
  return (
    <Box sx={{ px: 2, py: 2 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Notes
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Notes page content coming soon...
      </Typography>
    </Box>
  );
}
