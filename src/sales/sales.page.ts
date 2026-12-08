export interface SalePage {
  title: string;
  description: string;
  emptyMessage: string;
}

export const salePage: SalePage = {
  title: 'Ventas',
  description: 'Consulta las ventas y su estado.',
  emptyMessage: 'No hay ventas registradas.',
};
