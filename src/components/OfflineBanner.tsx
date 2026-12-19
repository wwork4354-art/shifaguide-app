import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import { Language } from '../types/health';

export function OfflineBanner({ lang }: { lang: Language }) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#7C3F0E] text-white text-xs font-medium shadow-lg no-print"
    >
      <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>
        {lang === 'ur'
          ? 'Offline Mode — Saved totke aur dawaiyan bina internet chal rahi hain.'
          : 'Offline Mode — Saved remedies and medicines remain available.'}
      </span>
    </div>
  );
}
