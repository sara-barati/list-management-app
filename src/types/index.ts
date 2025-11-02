export interface ListItem {
  id: string;
  title: string;
  subtitle: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ItemFormData {
  title: string;
  subtitle: string;
}
