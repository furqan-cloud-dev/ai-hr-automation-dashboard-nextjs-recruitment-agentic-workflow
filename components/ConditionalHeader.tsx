// components/ConditionalHeader.tsx
'use client';

import { usePathname } from 'next/navigation';
import AuthHeader from './AuthHeader';

export default function ConditionalHeader() {
  const pathname = usePathname();

  // Hide header if the path starts with /job/ or is exactly /job
  if (pathname.startsWith('/job')) {
    return null;
  }

  return <AuthHeader />;
}
