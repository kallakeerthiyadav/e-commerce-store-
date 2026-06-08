interface Props {
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
}

export function OrderStatusBadge({ status }: Props) {
  const statusConfig = {
    pending: { bg: 'bg-warning-100', text: 'text-warning-700', label: 'Pending' },
    confirmed: { bg: 'bg-primary-100', text: 'text-primary-700', label: 'Confirmed' },
    processing: { bg: 'bg-purple-100', text: 'text-purple-700', label: 'Processing' },
    shipped: { bg: 'bg-cyan-100', text: 'text-cyan-700', label: 'Shipped' },
    delivered: { bg: 'bg-success-100', text: 'text-success-700', label: 'Delivered' },
    cancelled: { bg: 'bg-error-100', text: 'text-error-700', label: 'Cancelled' },
  };

  const config = statusConfig[status];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  );
}
