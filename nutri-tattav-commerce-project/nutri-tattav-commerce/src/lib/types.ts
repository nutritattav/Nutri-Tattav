export type Product = {
  id: string; slug: string; name: string; description: string | null;
  category: string; price_paise: number; mrp_paise: number;
  weight_label: string; image_url: string | null; stock: number;
  is_active: boolean; created_at?: string;
};
export type CartLine = { product: Product; quantity: number };
export type AddressInput = {
  fullName: string; phone: string; email?: string; addressLine: string;
  city: string; state: string; pincode: string;
};
