import { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Paper,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  AppBar,
  Toolbar,
  keyframes,
} from "@mui/material";
import { Delete, CheckCircle, Undo } from "@mui/icons-material";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000/tasks";

type Todo = {
  id: number;
  title: string;
  done: boolean;
};

// Define the keyframes for right-to-left animation
const slideRightToLeft = keyframes`
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(-100%);
  }
`;

export default function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  // dialog states
  const [openDialog, setOpenDialog] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

  // Load tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  const addTask = async () => {
    if (task.trim() === "") return;
    try {
      const res = await axios.post(API_URL, { title: task });
      setTodos([...todos, res.data]);
      setTask("");
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const toggleComplete = async (id: number) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`);
      setTodos(todos.map((todo) => (todo.id === id ? res.data : todo)));
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  // ask before delete
  const handleDeleteClick = (id: number) => {
    setTaskToDelete(id);
    setOpenDialog(true);
  };

  const confirmDelete = async () => {
    if (taskToDelete !== null) {
      try {
        await axios.delete(`${API_URL}/${taskToDelete}`);
        setTodos(todos.filter((todo) => todo.id !== taskToDelete));
      } catch (err) {
        console.error("Error deleting task:", err);
      }
    }
    setOpenDialog(false);
    setTaskToDelete(null);
  };

  // Separate todos into active and completed
  const activeTodos = todos.filter(todo => !todo.done);
  const completedTodos = todos.filter(todo => todo.done);

  return (
    <>
      {/* Header with AppBar */}
      <AppBar position="static" sx={{ bgcolor: "#0d082cff", overflow: 'hidden' }}>
        <Toolbar sx={{ minHeight: '64px', position: 'relative' }}>
          <Box
            sx={{
              position: 'absolute',
              whiteSpace: 'nowrap',
              animation: `${slideRightToLeft} 5s linear infinite`,
              fontWeight: "bold",
              fontSize: '2rem',
              color: 'white',
            }}
          >
            M-Do
          </Box>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth={false}
        disableGutters
        sx={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#0d6305ff",
        }}
      >
        <Paper
          elevation={6}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: "20px",
            width: { xs: "95%", sm: "85%", md: "70%" },
            maxWidth: "800px",
            textAlign: "center",
            bgcolor: "#631248ff",
            mt: 2,
            mb: 2,
          }}
        >
          <Typography
            variant="h4"
            sx={{ mb: 3, fontWeight: "bold", color: "rgba(238, 242, 247, 1)" }}
          >
            My To-Do App
          </Typography>

          {/* Input + Button aligned evenly */}
          <Box display="flex" gap={2} justifyContent="center" mb={3}>
            <TextField
              label="Enter a task..."
              variant="outlined"
              fullWidth
              value={task}
              onChange={(e) => setTask(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "white",
                  },
                  "&:hover fieldset": {
                    borderColor: "white",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "white",
                  },
                },
                "& .MuiInputLabel-root": {
                  color: "white",
                },
                "& .MuiInputBase-input": {
                  color: "white",
                }
              }}
            />
            <Button
              variant="contained"
              onClick={addTask}
              sx={{
                flexShrink: 0,
                minWidth: "120px",
                bgcolor: "green",
              }}
            >
              Add
            </Button>
          </Box>

          {/* Active Tasks Section */}
          {activeTodos.length > 0 && (
            <Box mb={4}>
              <Typography 
                variant="h6" 
                sx={{ 
                  textAlign: "left", 
                  mb: 2, 
                  color: "rgba(238, 242, 247, 1)",
                  fontWeight: "bold"
                }}
              >
                Active Tasks ({activeTodos.length})
              </Typography>
              <List>
                {activeTodos.map((todo) => (
                  <ListItem
                    key={todo.id}
                    sx={{
                      mb: 1,
                      borderRadius: "10px",
                      bgcolor: "#f0f0f0",
                    }}
                    secondaryAction={
                      <>
                        <IconButton
                          edge="end"
                          color="success"
                          onClick={() => toggleComplete(todo.id)}
                        >
                          <CheckCircle />
                        </IconButton>
                        <IconButton
                          edge="end"
                          color="error"
                          onClick={() => handleDeleteClick(todo.id)}
                        >
                          <Delete />
                        </IconButton>
                      </>
                    }
                  >
                    <ListItemText
                      primary={todo.title}
                      sx={{
                        color: "black",
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}

          {/* Completed Tasks Section */}
          {completedTodos.length > 0 && (
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  textAlign: "left", 
                  mb: 2, 
                  color: "rgba(238, 242, 247, 1)",
                  fontWeight: "bold"
                }}
              >
                Completed Tasks ({completedTodos.length})
              </Typography>
              <List>
                {completedTodos.map((todo) => (
                  <ListItem
                    key={todo.id}
                    sx={{
                      mb: 1,
                      borderRadius: "10px",
                      bgcolor: "#d0f0c0",
                    }}
                    secondaryAction={
                      <>
                        <IconButton
                          edge="end"
                          color="primary"
                          onClick={() => toggleComplete(todo.id)}
                        >
                          <Undo />
                        </IconButton>
                        <IconButton
                          edge="end"
                          color="error"
                          onClick={() => handleDeleteClick(todo.id)}
                        >
                          <Delete />
                        </IconButton>
                      </>
                    }
                  >
                    <ListItemText
                      primary={todo.title}
                      sx={{
                        textDecoration: "line-through",
                        color: "gray",
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}

          {/* Show message when no tasks */}
          {todos.length === 0 && (
            <Typography sx={{ color: "rgba(238, 242, 247, 0.7)", mt: 2 }}>
              No tasks yet. Add a task to get started!
            </Typography>
          )}

          {/* Delete Confirmation Dialog */}
          <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Are you sure you want to delete this to-do? This action cannot be undone.
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button onClick={confirmDelete} color="error" variant="contained">
                Delete
              </Button>
            </DialogActions>
          </Dialog>
        </Paper>
      </Container>
    </>
  );
}