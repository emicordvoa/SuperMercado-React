import { Box, Button, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h3" gutterBottom>
        404
      </Typography>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        Página no encontrada.
      </Typography>
      <Button component={RouterLink} to="/" variant="contained">
        Volver al dashboard
      </Button>
    </Box>
  );
}
