import type { Metadata } from 'next';
import { AndonDemo } from './AndonDemo';

export const metadata: Metadata = {
  title: 'Андон',
  description: 'Интерактивная презентация Андона на вымышленных данных автомобильного производства.',
};

export default function AndonDemoRoute() {
  return <AndonDemo />;
}
