import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import AddPaymentModal from '../components/AddPaymentModal';

export default function Payment() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">To‘lovlar</h1>

        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-gray-200 text-black px-4 py-2 rounded-lg hover:bg-white transition"
        >
          <FiPlus />
          To‘lov qo‘shish
        </button>
      </div>

      {/* Table header (skeleton) */}
      <div className=" border border-gray-800 rounded-lg p-4 text-black grid grid-cols-4">
        <span>Talaba</span>
        <span>To‘lov miqdori</span>
        <span>Usul</span>
        <span>Sana</span>
      </div>

      {/* Modal */}
      {open && <AddPaymentModal onClose={() => setOpen(false)} />}
    </div>
  );
}
