import React, { useEffect, useState } from "react";
import {
  Container,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  Typography,
  Box,
  Paper,
} from "@mui/material";
import api from "./services/api";

interface Task {
  id: number;
  title: string;
  done: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const res = await api.get<Task[]>("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  // Add a new task
  const addTask = async () => {
    if (!newTask.trim()) return;
    try {
      const res = await api.post<Task>("/tasks", { title: newTask });
      setTasks([...tasks, res.data]);
      setNewTask("");
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // Mark a task as done
  const markDone = async (id: number) => {
    try {
      const res = await api.put<Task>(`/tasks/${id}`);
      setTasks(tasks.map(task => (task.id === id ? res.data : task)));
    } catch (err) {
      console.error("Error marking task done:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h4" gutterBottom align="center">
          Flask + React To-Do App
        </Typography>

        <Box display="flex" gap={2} mb={3}>
          <TextField
            fullWidth
            label="New Task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <Button variant="contained" color="primary" onClick={addTask}>
            Add
          </Button>
        </Box>

        <List>
          {tasks.map((task) => (
            <ListItem
              key={task.id}
              sx={{ textDecoration: task.done ? "line-through" : "none" }}
              secondaryAction={
                <Checkbox
                  edge="end"
                  checked={task.done}
                  onChange={() => markDone(task.id)}
                />
              }
            >
              <ListItemText primary={task.title} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}

export default App;
