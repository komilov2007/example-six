import { FiX } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init();

export default function AddPaymentModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div
        data-aos="zoom-in"
        className="bg-[#0f0f0f] text-white w-[500px] rounded-2xl border border-gray-700 p-6"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Yangi to‘lov qo‘shish</h2>
          <button onClick={onClose}>
            <FiX size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-400">Talaba</label>
            <input
              placeholder="Talaba ismi bilan qidiring..."
              className="w-full mt-1 p-2 rounded bg-black border border-gray-700"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Guruh</label>
            <input
              placeholder="Guruh nomi bilan qidiring..."
              className="w-full mt-1 p-2 rounded bg-black border border-gray-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-400">To‘lov miqdori</label>
              <input
                placeholder="To‘lov miqdori"
                className="w-full mt-1 p-2 rounded bg-black border border-gray-700"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Oy</label>
              <input
                type="month"
                className="w-full mt-1 p-2 rounded bg-black border border-gray-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-400">To‘lov usuli</label>
              <select className="w-full mt-1 p-2 rounded bg-black border border-gray-700">
                <option>Naqd</option>
                <option>Karta</option>
                <option>Click</option>
                <option>Payme</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-400">Sana</label>
              <input
                type="date"
                className="w-full mt-1 p-2 rounded bg-black border border-gray-700"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded border border-gray-600 hover:bg-gray-800"
          >
            Bekor qilish
          </button>
          <button className="px-4 py-2 rounded bg-white text-black font-medium">
            Saqlash
          </button>
        </div>
      </div>
    </div>
  );
}
