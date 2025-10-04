'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// This page just redirects to the default profile settings page.
export default function SettingsPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/settings/profile');
  }, [router]);

  return null;
}
