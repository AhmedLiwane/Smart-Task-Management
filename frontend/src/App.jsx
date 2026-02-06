import React, { useState, useEffect, useCallback } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Chip,
  Snackbar,
  Alert,
  Backdrop,
  CircularProgress,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { AutoAwesome } from "@mui/icons-material";
import dayjs from "dayjs";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import AIPopup from "./components/AIPopup";
import * as api from "./api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: dayjs(),
  });
  const [editingId, setEditingId] = useState(null);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [notification, setNotification] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [loading, setLoading] = useState(false);

  const showNotify = (msg, sev = "success") =>
    setNotification({ open: true, message: msg, severity: sev });

  const loadTasks = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoading(true);
    try {
      const { data } = await api.getTasks();
      setTasks(data);
    } catch (error) {
      console.error(error);
      showNotify("Erreur de connexion au serveur", "error");
    } finally {
      setTimeout(() => setLoading(false), 500);
    }
  }, []);

  useEffect(() => {
    loadTasks(true);
  }, [loadTasks]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formData, dueDate: formData.dueDate.toISOString() };
    try {
      if (editingId) {
        await api.updateTask(editingId, payload);
        showNotify("Tâche mise à jour");
      } else {
        await api.createTask(payload);
        showNotify("Tâche créée avec succès");
      }
      setEditingId(null);
      setFormData({ title: "", description: "", dueDate: dayjs() });
      loadTasks();
    } catch (error) {
      console.error(error);
      showNotify("Erreur lors de l'enregistrement", "error");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteTask(id);
      showNotify("Tâche supprimée", "info");
      loadTasks();
    } catch (error) {
      console.error(error);
      showNotify("Erreur lors de la suppression", "error");
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
        <Backdrop
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={loading}
        >
          <Box textAlign="center">
            <CircularProgress color="inherit" />
            <Typography sx={{ mt: 2 }}>Chargement des tâches...</Typography>
          </Box>
        </Backdrop>

        <TaskForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          editingId={editingId}
          onCancel={() => {
            setEditingId(null);
            setFormData({ title: "", description: "", dueDate: dayjs() });
          }}
        />

        <Typography
          variant="h6"
          sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
        >
          Mes tâches <Chip label={tasks.length} color="primary" size="small" />
        </Typography>

        <TaskList
          tasks={tasks}
          onToggle={async (t) => {
            try {
              await api.updateTask(t.id, { isCompleted: !t.isCompleted });
              loadTasks();
            } catch (err) {
              console.error(err);
            }
          }}
          onEdit={(t) => {
            setEditingId(t.id);
            setFormData({
              title: t.title,
              description: t.description,
              dueDate: dayjs(t.dueDate),
            });
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onDelete={handleDelete}
        />

        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Button
            variant="outlined"
            color="secondary"
            startIcon={<AutoAwesome />}
            onClick={() => setAiModalOpen(true)}
          >
            Vision IA
          </Button>
        </Box>

        <AIPopup open={aiModalOpen} onClose={() => setAiModalOpen(false)} />

        <Snackbar
          open={notification.open}
          autoHideDuration={3000}
          onClose={() => setNotification({ ...notification, open: false })}
        >
          <Alert
            severity={notification.severity}
            variant="filled"
            sx={{ width: "100%" }}
          >
            {notification.message}
          </Alert>
        </Snackbar>
      </Container>
    </LocalizationProvider>
  );
}

export default App;
