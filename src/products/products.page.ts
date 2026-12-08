export interface ProductPage {
  title: string;
  description: string;
  emptyMessage: string;
}

export const productPage: ProductPage = {
  title: 'Productos',
  description: 'Catálogo y administración de productos.',
  emptyMessage: 'No hay productos disponibles.',
};
