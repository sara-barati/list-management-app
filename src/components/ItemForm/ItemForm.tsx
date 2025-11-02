import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material';
import type { ListItem, ItemFormData } from '../../types';

interface ItemFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ItemFormData) => void;
  editingItem?: ListItem | null;
}

const ItemForm: React.FC<ItemFormProps> = ({
  open,
  onClose,
  onSubmit,
  editingItem,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
  } = useForm<ItemFormData>({
    mode: 'onChange',
    defaultValues: {
      title: '',
      subtitle: '',
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        title: editingItem?.title || '',
        subtitle: editingItem?.subtitle || '',
      });
    }
  }, [open, editingItem, reset]);

  const handleFormSubmit = (data: ItemFormData) => {
    onSubmit(data);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const titleValue = watch('title');
  const subtitleValue = watch('subtitle');

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        component: 'form',
        onSubmit: handleSubmit(handleFormSubmit),
      }}
    >
      <DialogTitle>
        {editingItem ? '✏️ Edit Item' : '➕ Create New Item'}
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
          <TextField
            label="Title"
            variant="outlined"
            fullWidth
            {...register('title', {
              required: 'Title is required',
              minLength: {
                value: 2,
                message: 'Title must be at least 2 characters',
              },
              maxLength: {
                value: 100,
                message: 'Title must be less than 100 characters',
              },
            })}
            error={!!errors.title}
            helperText={errors.title?.message}
            placeholder="Enter item title"
          />

          <TextField
            label="Subtitle"
            variant="outlined"
            fullWidth
            multiline
            rows={4}
            {...register('subtitle', {
              required: 'Subtitle is required',
              minLength: {
                value: 5,
                message: 'Subtitle must be at least 5 characters',
              },
              maxLength: {
                value: 500,
                message: 'Subtitle must be less than 500 characters',
              },
            })}
            error={!!errors.subtitle}
            helperText={errors.subtitle?.message}
            placeholder="Enter item description"
          />

          <Alert severity="info">
            Character count: Title {titleValue?.length || 0}/100 • Subtitle{' '}
            {subtitleValue?.length || 0}/500
          </Alert>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={handleClose} color="inherit">
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={!isValid}>
          {editingItem ? 'Update Item' : 'Create Item'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ItemForm;
