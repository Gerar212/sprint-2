export interface InventoryPage {
  title: string;
  description: string;
  emptyMessage: string;
}

export const inventoryPage: InventoryPage = {
  title: 'Inventario',
  description: 'Consulta las existencias por producto.',
  emptyMessage: 'No hay existencias registradas.',
};
