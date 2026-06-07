import { Box, Card, CardContent, Typography } from '@mui/material';

export default function StatCard({ title, value, icon, helperText, severity = 'primary' }) {
  return (
    <Card sx={{ minWidth: 240, flex: 1, borderLeft: 6, borderColor: `${severity}.main` }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          {icon}
        </Box>
        <Typography variant="h5" component="p">
          {value}
        </Typography>
        {helperText ? (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {helperText}
          </Typography>
        ) : null}
      </CardContent>
    </Card>
  );
}
