import React from "react";
import {
  List,
  Paper,
  Typography,
  Divider,
  ListItem,
  ListItemText,
  IconButton,
  Checkbox,
  Box,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import dayjs from "dayjs";

function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  return (
    <Paper elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
      <List sx={{ p: 0 }}>
        {tasks.length === 0 && (
          <Typography
            sx={{ p: 4, textAlign: "center", color: "text.secondary" }}
          >
            Aucune tâche pour le moment.
          </Typography>
        )}
        {tasks.map((task) => (
          <React.Fragment key={task.id}>
            <ListItem
              secondaryAction={
                <Box>
                  <IconButton onClick={() => onEdit(task)} color="primary">
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => onDelete(task.id)} color="error">
                    <Delete />
                  </IconButton>
                </Box>
              }
            >
              <Checkbox
                checked={task.isCompleted}
                onChange={() => onToggle(task)}
              />
              <ListItemText
                primary={task.title}
                secondary={`${dayjs(task.dueDate).format("DD MMM YYYY")} — ${task.description || "Pas de description"}`}
                sx={{
                  textDecoration: task.isCompleted ? "line-through" : "none",
                  opacity: task.isCompleted ? 0.6 : 1,
                }}
              />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </Paper>
  );
}

export default TaskList;
