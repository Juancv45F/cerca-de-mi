import { useEffect, useRef, useState } from 'react';
import * as Location from 'expo-location';

type LocationStatus = 'idle' | 'loading' | 'granted' | 'denied' | 'error';

export function useLocation() {
  const [status, setStatus] = useState<LocationStatus>('idle');
  const mounted = useRef(true);
  const requesting = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  async function request() {
    if (requesting.current) return;
    requesting.current = true;
    setStatus('loading');
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') {
        if (mounted.current) setStatus('denied');
        return;
      }
      // En web, Expo puede consultar la ubicación al pedir permiso. No guardamos ni enviamos coordenadas.
      if (mounted.current) setStatus('granted');
    } catch {
      if (mounted.current) setStatus('error');
    } finally {
      requesting.current = false;
    }
  }

  return { status, request };
}
