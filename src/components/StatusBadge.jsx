const STYLES = {
  paid: 'bg-up/10 text-up',
  pending: 'bg-accent/10 text-accent-soft',
  failed: 'bg-down/10 text-down',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium capitalize ${STYLES[status] ?? ''}`}>
      {status}
    </span>
  )
}
