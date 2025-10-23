import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Grid, TextField, Button, Alert } from '@mui/material';
import axios from 'axios';

export default function UserNotes() {
  const [userId, setUserId] = useState('');
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState('');

  const fetchNotes = async () => {
    if (!userId) {
      setError('Please enter a User ID');
      return;
    }

    try {
      const res = await axios.get(`http://hyeumine.com/mynotes.php?id=${userId}`);
      const notesData = res.data.notes || [];
      setNotes(notesData.map((item, i) => ({ id: i + 1, note: item[0] || '' })));
      setError('');
    } catch (err) {
      setError('Failed to fetch notes');
      console.error(err);
    }
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Notes of User ID:
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          label="Enter User ID"
          type="number"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          sx={{ flexGrow: 1 }}
        />
        <Button variant="contained" onClick={fetchNotes}>Fetch Notes</Button>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      <Grid container spacing={2} columns={12}>
        {notes.map((note) => (
          <Grid key={note.id} sx={{ width: '100%', maxWidth: { xs: '100%', sm: '50%', md: '33.33%' } }}>
            <Card sx={{ backgroundColor: '#fefefe', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', mb: 2 }}>
              <CardContent>
                <Typography>{note.note}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
