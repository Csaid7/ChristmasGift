import { useEffect, useEffectEvent, useState } from 'react';
import { AppState } from 'react-native';

import { Dialog } from '@/components/ui/dialog';
import { useOutfits } from '@/features/outfits/outfits-context';
import { hasUnsavedChanges } from '@/features/outfits/outfits-reducer';

import { isOutdated } from './is-outdated';

type UpdateNoticeProps = { check?: () => Promise<boolean>; reload?: () => void };

/**
 * Web only. An installed app can stay in memory for days, so each time it is reopened
 * this looks for a new version. It refreshes at once unless that would clear her outfits.
 */
export function UpdateNotice({ check = checkLivePage, reload = reloadPage }: UpdateNoticeProps) {
  const { state } = useOutfits();
  const [asking, setAsking] = useState(false);

  // Reads the outfits when the check finishes, not when it began.
  const install = useEffectEvent(() => {
    if (state.saved.length > 0 || hasUnsavedChanges(state)) {
      setAsking(true);
    } else {
      reload();
    }
  });
  const onStatus = useEffectEvent(async (status: string) => {
    if (status === 'active' && (await check())) {
      install();
    }
  });

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (status) => onStatus(status));
    return () => subscription.remove();
  }, []);

  if (!asking) {
    return null;
  }
  // Added only while asking: on web, that puts it in front of any dialog already open.
  return (
    <Dialog
      visible
      title="A new version is ready"
      message="Refreshing clears the outfits you’ve made in this demo. You can also finish first and refresh later."
      dismissLabel="Later"
      onDismiss={() => setAsking(false)}
      confirm={{ label: 'Refresh now', onPress: reload }}
    />
  );
}

export async function checkLivePage(): Promise<boolean> {
  if (__DEV__) {
    return false;
  }
  try {
    const response = await fetch('/', { cache: 'no-store' });
    const inUse = [...document.querySelectorAll('script[src^="/_expo/"], link[href^="/_expo/"]')].map(
      (element) => (element.getAttribute('src') ?? element.getAttribute('href'))!
    );
    return response.ok && isOutdated(inUse, await response.text());
  } catch {
    // No connection. The next reopening checks again.
    return false;
  }
}

const reloadPage = () => window.location.reload();
