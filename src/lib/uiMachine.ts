import { useEffect, useRef } from 'react';


export function useMountedRef(): {readonly current: boolean} {
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  return mounted;
}
