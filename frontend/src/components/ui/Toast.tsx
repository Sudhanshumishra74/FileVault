export function Toast({ message, error = false }: { message: string; error?: boolean }) { return <div className={`toast ${error ? 'toast-error' : ''}`}>{message}</div>; }
