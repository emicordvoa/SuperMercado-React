import { Box, Typography } from '@mui/material';

export default function EmptyState({ title, description, action }) {
  return (
    <Box sx={{ textAlign: 'center', p: 4, borderRadius: 2, bgcolor: 'background.paper', boxShadow: 1 }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {description}
      </Typography>
      {action ? <Box>{action}</Box> : null}
    </Box>
  );
}
