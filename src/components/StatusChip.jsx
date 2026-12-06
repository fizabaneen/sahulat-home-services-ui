import { useLanguage } from '../i18n';

const STATUS_CLASS_MAP = {
  Pending: 'chip-pending',
  Confirmed: 'chip-confirmed',
  Completed: 'chip-completed',
  Cancelled: 'chip-cancelled',
};

// Colored status chip for booking states
function StatusChip({ status }) {
  const { t } = useLanguage();
  return <span className={STATUS_CLASS_MAP[status] || 'chip-pending'}>{t(`status.${status}`)}</span>;
}

export default StatusChip;
