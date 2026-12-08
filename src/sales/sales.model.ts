export interface Sale {
  id: number;
  customer_id: number;
  status: 'pending' | 'paid' | 'cancelled';
  total: string;
  created_at: Date;
}
