import React from 'react';
import { Box, Typography } from '@mui/material';
import type { ListItem as ListItemType } from '../../types';
import ListItem from '../ListItem/ListItem';

interface ListProps {
  items: ListItemType[];
  onEdit: (item: ListItemType) => void;
  onDelete: (item: ListItemType) => void;
}

const List: React.FC<ListProps> = ({ items, onEdit, onDelete }) => {
  if (items.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          No items found
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Create your first item to get started
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" component="h2" sx={{ mb: 3, fontWeight: 600 }}>
        Items ({items.length})
      </Typography>

      <Box>
        {items.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </Box>
    </Box>
  );
};

export default List;
