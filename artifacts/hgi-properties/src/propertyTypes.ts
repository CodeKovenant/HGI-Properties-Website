export interface ManagedProperty {
  id: number;
  title: string;
  location: string;
  category: string;
  status: string;
  description: string;
  imageUrl: string | null;
  units: number;
  floors: number;
  price: string | null;
}
