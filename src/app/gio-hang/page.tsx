import type { Metadata } from 'next';
import CartScreen from '@/screens/CartScreen';
import { getProducts } from '@/lib/products';

export const metadata: Metadata = { title: 'Giỏ hàng', robots: { index: false } };
export const revalidate = 60;

export default async function CartPage() {
  return <CartScreen products={await getProducts()} />;
}
