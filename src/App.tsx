import React, { useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Snackbar,
  Alert,
  // Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import type { ListItem, ItemFormData } from './types';
import List from './components/List/List';
import ItemForm from './components/ItemForm/ItemForm';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
  },
});

const App: React.FC = () => {
  const [items, setItems] = useState<ListItem[]>([
    {
      id: '1',
      title: 'Sample Item',
      subtitle: 'This is a sample item description',
      createdAt: new Date().toISOString(),
    },
  ]);

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ListItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<ListItem | null>(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    type: 'success' as 'success' | 'error',
  });

  const openCreateModal = () => {
    setEditingItem(null);
    setIsFormModalOpen(true);
  };

  const openEditModal = (item: ListItem) => {
    setEditingItem(item);
    setIsFormModalOpen(true);
  };

  const openDeleteModal = (item: ListItem) => {
    setDeletingItem(item);
    setIsDeleteModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingItem(null);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingItem(null);
  };

  const handleFormSubmit = (data: ItemFormData) => {
    if (editingItem) {
      const updatedItems = items.map((item) => {
        if (item.id === editingItem.id) {
          return {
            ...item,
            title: data.title,
            subtitle: data.subtitle,
            updatedAt: new Date().toISOString(),
          };
        }
        return item;
      });
      setItems(updatedItems);
      setSnackbar({
        open: true,
        message: 'Item updated successfully',
        type: 'success',
      });
    } else {
      const newItem: ListItem = {
        id: Date.now().toString(),
        title: data.title,
        subtitle: data.subtitle,
        createdAt: new Date().toISOString(),
      };
      setItems([newItem, ...items]);
      setSnackbar({
        open: true,
        message: 'Item created successfully',
        type: 'success',
      });
    }
    closeFormModal();
  };

  const confirmDelete = () => {
    if (deletingItem) {
      const filteredItems = items.filter((item) => item.id !== deletingItem.id);
      setItems(filteredItems);
      setSnackbar({
        open: true,
        message: 'Item deleted successfully',
        type: 'success',
      });
    }
    closeDeleteModal();
  };

  const closeSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 3 }}
          >
            <Box>
              <Typography
                variant="h4"
                component="h1"
                fontWeight="bold"
                gutterBottom
              >
                List Manager
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Create and manage your items
              </Typography>
            </Box>

            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={openCreateModal}
              size="large"
            >
              Create Item
            </Button>
          </Box>
        </Box>

        <List items={items} onEdit={openEditModal} onDelete={openDeleteModal} />

        <ItemForm
          open={isFormModalOpen}
          onClose={closeFormModal}
          onSubmit={handleFormSubmit}
          editingItem={editingItem}
        />

        <Dialog
          open={isDeleteModalOpen}
          onClose={closeDeleteModal}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Delete Item</DialogTitle>

          <DialogContent>
            <Alert severity="warning" sx={{ mb: 2 }}>
              This action cannot be undone.
            </Alert>

            <Typography>
              Are you sure you want to delete{' '}
              <strong>"{deletingItem?.title}"</strong>?
            </Typography>
          </DialogContent>

          <DialogActions>
            <Button onClick={closeDeleteModal}>Cancel</Button>
            <Button onClick={confirmDelete} color="error" variant="contained">
              Delete
            </Button>
          </DialogActions>
        </Dialog>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={closeSnackbar}
        >
          <Alert onClose={closeSnackbar} severity={snackbar.type}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </ThemeProvider>
  );
};

export default App;
