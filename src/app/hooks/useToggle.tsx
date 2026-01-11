import { useCallback, useState } from 'react';

export default function useToggle(initial = false) {
    const [open, setOpen] = useState<boolean>(initial);
    const on = useCallback(() => setOpen(true), []);
    const off = useCallback(() => setOpen(false), []);
    const toggle = useCallback(() => setOpen((s) => !s), []);
    const set = useCallback((v: boolean) => setOpen(v), []);
    return { open, set, on, off, toggle };
}
