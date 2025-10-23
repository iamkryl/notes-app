import './App.css';
import { useState } from 'react';
import UserForm from './components/UserForm';
import NoteForm from './components/NoteForm';
import UserNotes from './components/UserNotes';
import NoteList from './components/NoteList';
import { Box, Button } from '@mui/material';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('createUser');

  return (
    <div className="App">
      <div className="container">
        {}
        <Box className="sidebar">
          <Button
            variant={activeTab === 'createUser' ? 'contained' : 'outlined'}
            onClick={() => setActiveTab('createUser')}
          >
            Create User
          </Button>
          <Button
            variant={activeTab === 'createNote' ? 'contained' : 'outlined'}
            onClick={() => setActiveTab('createNote')}
          >
            Create Note
          </Button>
          <Button
            variant={activeTab === 'userNotes' ? 'contained' : 'outlined'}
            onClick={() => setActiveTab('userNotes')}
          >
            Notes of User ID
          </Button>
          <Button
            variant={activeTab === 'allNotes' ? 'contained' : 'outlined'}
            onClick={() => setActiveTab('allNotes')}
          >
            All Notes
          </Button>
        </Box>

        {}
        <Box className="mainContent">
          {activeTab === 'createUser' && <UserForm setCurrentUser={setCurrentUser} />}
          {activeTab === 'createNote' && <NoteForm currentUser={currentUser} />}
          {activeTab === 'userNotes' && <UserNotes currentUser={currentUser} />}
          {activeTab === 'allNotes' && <NoteList />}
        </Box>
      </div>
    </div>
  );
}

export default App;
