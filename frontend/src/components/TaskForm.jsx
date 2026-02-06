import React from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { Edit, Add } from "@mui/icons-material";

function TaskForm({
  formData,
  setFormData,
  handleSubmit,
  editingId,
  onCancel,
}) {
  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom fontWeight="bold">
        {editingId ? "Modifier la tâche" : "Nouvelle tâche"}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Titre"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <TextField
          label="Description"
          multiline
          rows={2}
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <DatePicker
          label="Date d'échéance"
          value={formData.dueDate}
          onChange={(newValue) =>
            setFormData({ ...formData, dueDate: newValue })
          }
        />
        <Button
          variant="contained"
          type="submit"
          size="large"
          startIcon={editingId ? <Edit /> : <Add />}
        >
          {editingId ? "Enregistrer" : "Ajouter"}
        </Button>
        {editingId && (
          <Button color="inherit" onClick={onCancel}>
            Annuler
          </Button>
        )}
      </Box>
    </Paper>
  );
}

export default TaskForm;
