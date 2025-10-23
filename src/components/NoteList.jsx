import { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import axios from 'axios';
import '../App.css';

export default function NoteList() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const fetchAllNotes = async () => {
      try {
        const res = await axios.get('http://hyeumine.com/notesposted.php');
        const allNotes = res.data.notes || [];
        setNotes(allNotes.map((item, i) => ({ id: i + 1, note: item[2] || '' })));
      } catch (err) {
        console.error(err);
      }
    };
    fetchAllNotes();
  }, []);

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h4">All Notes</Typography>
      <Box sx={{ mt: 2 }}>
        {notes.map((note) => (
          <div key={note.id} className="note-card">
            <div className="note-meta">Note ID: {note.id}</div>
            <div className="note-content">{note.note}</div>
          </div>
        ))}
      </Box>
    </Box>
  );
}
