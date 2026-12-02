import type { Metadata } from 'next';
import { KoreanLawExplorer } from '@/components/KoreanLawExplorer';

export const metadata: Metadata = {
  title: 'Korean Law Explorer | PolicyEcho',
  description: 'Enacted Korean laws that echo global governance norms — no API required',
};

export default function LawExplorerPage() {
  return <KoreanLawExplorer />;
}
