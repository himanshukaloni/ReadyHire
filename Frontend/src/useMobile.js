import { useSyncExternalStore } from 'react'
const mq = window.matchMedia('(max-width: 760px)')
const watch = (cb) => { mq.addEventListener('change', cb); return () => mq.removeEventListener('change', cb) }
export default function useMobile() { return useSyncExternalStore(watch, () => mq.matches) }
