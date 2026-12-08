export interface CustomerPage {
  title: string;
  description: string;
  emptyMessage: string;
}

export const customerPage: CustomerPage = {
  title: 'Clientes',
  description: 'Consulta los clientes registrados.',
  emptyMessage: 'No hay clientes disponibles.',
};
