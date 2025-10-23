import { useState } from 'react';
import { Box, TextField, Button, Paper, Typography, Alert } from '@mui/material';
import axios from 'axios';

export default function UserForm({ setCurrentUser }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [createdUserId, setCreatedUserId] = useState(''); // new state to show ID

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstName || !lastName) {
      setMessage('Please enter both first and last name');
      setMessageType('error');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('firstname', firstName);
      formData.append('lastname', lastName);

      const response = await axios.post('http://hyeumine.com/newuser.php', formData);
      console.log(response.data);

      const userId = response.data.id || '';
      setCurrentUser(userId);
      setCreatedUserId(userId); // save ID to display

      setMessage('User created successfully!');
      setMessageType('success');
      setFirstName('');
      setLastName('');
    } catch (err) {
      setMessage('Failed to create user');
      setMessageType('error');
      console.error(err);
    }
  };

  return (
    <Box>
      <Typography variant="h4">Create User</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            margin="normal"
            required
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>Create User</Button>
        </form>

        {message && <Alert severity={messageType} sx={{ mt: 2 }}>{message}</Alert>}

        {/* Display the created user ID */}
        {createdUserId && (
          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2" color="gray">
              Your User ID: {createdUserId}
            </Typography>
            <Button
              size="small"
              variant="outlined"
              onClick={() => navigator.clipboard.writeText(createdUserId)}
            >
              Copy ID
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
