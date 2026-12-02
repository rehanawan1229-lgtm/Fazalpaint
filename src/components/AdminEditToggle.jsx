import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAdminAuth } from '../contexts/AdminAuthContext';

function AdminEditToggle() {
  const { isAdmin, editMode, toggleEditMode } = useAdminAuth();
  const { pathname } = useLocation();
  const hasBottomBar = pathname === '/checkout';

  if (!isAdmin) return null;

  return (
    <motion.button
      type="button"
      onClick={toggleEditMode}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={`fixed ${hasBottomBar ? 'bottom-[calc(5.75rem+env(safe-area-inset-bottom))] lg:bottom-[calc(1.25rem+env(safe-area-inset-bottom))]' : 'bottom-[calc(1.25rem+env(safe-area-inset-bottom))]'} left-4 z-[60] rounded-full border px-4 py-3 text-sm font-semibold shadow-soft transition-colors ${editMode ? 'border-[#F59E0B] bg-[#0F2A5C] text-[#F8FAFC]' : 'border-dashed border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]'}`}
    >
      <span className="mr-2 inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
      Edit Mode: {editMode ? 'ON' : 'OFF'}
    </motion.button>
  );
}

export default AdminEditToggle;
