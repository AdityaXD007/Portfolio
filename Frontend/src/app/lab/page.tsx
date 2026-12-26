import type { Metadata } from 'next';
import LabExperience from '@/components/LabExperience';

export const metadata: Metadata = {
  title: '3D Laptop Lab | Aditya Karki',
  description:
    'Interactive 3D laptop showcase of featured projects by Aditya Karki.',
};

export default function LabRoutePage() {
  return <LabExperience />;
}
