import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";

function AIPopup({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle fontWeight="bold">
        Vision IA : Futur de l'application
      </DialogTitle>
      <DialogContent dividers>
        <Typography gutterBottom>
          <strong>1. Création Auto :</strong> Utilisation d'un LLM pour
          transformer une phrase comme "RDV demain à 10h" en tâche structurée.
        </Typography>
        <Typography gutterBottom>
          <strong>2. Priorités :</strong> Analyse sémantique pour classer les
          tâches par importance réelle.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained">
          Compris
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AIPopup;
