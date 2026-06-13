import {useEffect, useState} from 'react';
import {
  getInitialWatchEvents,
  subscribeToWatchEvents,
} from '../native/WatchEventsNativeModule';
import {logBackendPlaceholder} from '../services/backendPlaceholder';

export function useWatchEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    let mounted = true;

    getInitialWatchEvents().then(initialEvents => {
      if (mounted && Array.isArray(initialEvents)) {
        setEvents(initialEvents);
      }
    });

    const subscription = subscribeToWatchEvents(event => {
      console.log('Received Watch Event:', event);
      logBackendPlaceholder(event);

      setEvents(currentEvents => [event, ...currentEvents]);
    });

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  return events;
}
