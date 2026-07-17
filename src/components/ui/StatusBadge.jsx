const MAP = {
  open: { label: 'مفتوح', labelEn: 'Open', cls: 'bg-success-bg text-success' },
  preparing: { label: 'قيد التحضير', labelEn: 'Preparing', cls: 'bg-warning-bg text-warning' },
  ready: { label: 'جاهز', labelEn: 'Ready', cls: 'bg-info-bg text-info' },
  completed: { label: 'مكتمل', labelEn: 'Completed', cls: 'bg-success-bg text-success' },
  cancelled: { label: 'ملغي', labelEn: 'Cancelled', cls: 'bg-danger-bg text-danger' },
  available: { label: 'متاحة', labelEn: 'Available', cls: 'bg-success-bg text-success' },
  occupied: { label: 'مشغولة', labelEn: 'Occupied', cls: 'bg-danger-bg text-danger' },
  reserved: { label: 'محجوزة', labelEn: 'Reserved', cls: 'bg-warning-bg text-warning' },
  disabled: { label: 'معطلة', labelEn: 'Disabled', cls: 'bg-bg-hover text-txt-muted' },
  active: { label: 'نشط', labelEn: 'Active', cls: 'bg-success-bg text-success' },
  inactive: { label: 'غير نشط', labelEn: 'Inactive', cls: 'bg-danger-bg text-danger' },
  hidden: { label: 'مخفي', labelEn: 'Hidden', cls: 'bg-bg-hover text-txt-muted' },
}

export default function StatusBadge({ status, isRTL = true, className = '' }) {
  const conf = MAP[status] || MAP.available
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${conf.cls} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {isRTL ? conf.label : conf.labelEn}
    </span>
  )
}
