import { FolderOpen } from 'lucide-react';
export function EmptyState({ title, copy, action }: { title: string; copy: string; action?: React.ReactNode }) { return <div className="empty-state"><div className="empty-icon"><FolderOpen size={20} /></div><h3>{title}</h3><p>{copy}</p>{action}</div>; }
