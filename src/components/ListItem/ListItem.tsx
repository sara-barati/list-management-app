import React from 'react';
import { Card, CardContent, Typography, IconButton, Box } from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import type { ListItem as ListItemType } from '../../types';

interface ListItemProps {
  item: ListItemType;
  onEdit: (item: ListItemType) => void;
  onDelete: (item: ListItemType) => void;
}

const ListItem: React.FC<ListItemProps> = ({ item, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US');
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <Box flex={1}>
            <Typography
              variant="h6"
              component="h2"
              sx={{ fontWeight: 600, mb: 1 }}
            >
              {item.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {item.subtitle}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Created: {formatDate(item.createdAt)}
            </Typography>
            {item.updatedAt && item.updatedAt !== item.createdAt && (
              <Typography
                variant="caption"
                color="primary"
                sx={{ display: 'block', mt: 0.5 }}
              >
                Updated: {formatDate(item.updatedAt)}
              </Typography>
            )}
          </Box>

          <Box sx={{ ml: 2 }}>
            <IconButton
              onClick={() => onEdit(item)}
              color="primary"
              size="medium"
              sx={{ mr: 1 }}
            >
              <Edit />
            </IconButton>
            <IconButton
              onClick={() => onDelete(item)}
              color="error"
              size="medium"
            >
              <Delete />
            </IconButton>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ListItem;
