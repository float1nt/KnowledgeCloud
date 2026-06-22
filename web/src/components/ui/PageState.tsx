import { AlertCircle, Inbox } from "lucide-react";

export function LoadingState() {
  return <div className="skeleton-grid" aria-label="正在加载"><span /><span /><span /></div>;
}

export function EmptyState({ message = "这里还没有内容" }: { message?: string }) {
  return <div className="page-state"><Inbox aria-hidden="true" /><p>{message}</p></div>;
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return <div className="page-state error-state"><AlertCircle aria-hidden="true" /><p>内容暂时无法加载</p>{onRetry ? <button type="button" onClick={onRetry}>重试</button> : null}</div>;
}
