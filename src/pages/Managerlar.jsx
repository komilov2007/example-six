import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function ManagersPage() {
  const { token } = useAuth();

  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openInfo, setOpenInfo] = useState(false);
  const [selectedManager, setSelectedManager] = useState(null);

  const [openAddModal, setOpenAddModal] = useState(false);
  const [adding, setAdding] = useState(false);

  const [newManager, setNewManager] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    work_date: '',
    role: 'manager',
  });

  // ================= FETCH =================
  const fetchManagers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        'https://admin-crm.onrender.com/api/staff/all-managers',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setManagers(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchManagers();
  }, [token]);

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm('Managerni o‘chirmoqchimisiz?')) return;
    try {
      await axios.delete(
        `https://admin-crm.onrender.com/api/staff/delete/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setManagers((p) => p.filter((m) => m.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // ================= ADD =================
  const handleAddManager = async () => {
    const { first_name, last_name, email, password, work_date } = newManager;
    if (!first_name || !last_name || !email || !password || !work_date) {
      alert('Barcha maydonlarni to‘ldiring');
      return;
    }

    try {
      setAdding(true);
      const res = await axios.post(
        'https://admin-crm.onrender.com/api/staff/create-manager',
        newManager,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setManagers((p) => [...p, res.data.data]);
      setOpenAddModal(false);
      setNewManager({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        work_date: '',
        role: 'manager',
      });
    } catch (err) {
      alert('Xatolik yuz berdi');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return <div className="p-6">Yuklanmoqda...</div>;
  }

  return (
    <div className="min-h-screen bg-white p-6 text-black">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Managerlar</h1>
        <button
          onClick={() => setOpenAddModal(true)}
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          + Manager qo‘shish
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto bg-white border rounded shadow">
        <table className="min-w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Ism</th>
              <th className="p-3">Familiya</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {managers.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-400">
                  Ma’lumot yo‘q
                </td>
              </tr>
            ) : (
              managers.map((m) => (
                <tr key={m.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{m.first_name}</td>
                  <td className="p-3">{m.last_name}</td>
                  <td className="p-3">{m.email}</td>
                  <td className="p-3">{m.role}</td>
                  <td className="p-3">
                    <button
                      onClick={() => {
                        setSelectedManager(m);
                        setOpenInfo(true);
                      }}
                      className="text-blue-600 hover:underline"
                    >
                      Ko‘rish
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* INFO MODAL */}
      {openInfo && selectedManager && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-full max-w-md">
            <h2 className="text-lg font-bold mb-4">Manager ma’lumotlari</h2>

            <p>
              <b>Ism:</b> {selectedManager.first_name}
            </p>
            <p>
              <b>Familiya:</b> {selectedManager.last_name}
            </p>
            <p>
              <b>Email:</b> {selectedManager.email}
            </p>
            <p>
              <b>Role:</b> {selectedManager.role}
            </p>
            <p>
              <b>Ish sanasi:</b> {selectedManager.work_date}
            </p>

            <div className="flex justify-between mt-6">
              <button
                onClick={() => setOpenInfo(false)}
                className="px-4 py-2 border rounded"
              >
                Yopish
              </button>
              <button
                onClick={() => {
                  handleDelete(selectedManager.id);
                  setOpenInfo(false);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                O‘chirish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD MODAL */}
      {openAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-full max-w-lg">
            <h2 className="text-lg font-bold mb-4">Yangi Manager</h2>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <input
                placeholder="Ism"
                className="border p-2 rounded"
                value={newManager.first_name}
                onChange={(e) =>
                  setNewManager({ ...newManager, first_name: e.target.value })
                }
              />
              <input
                placeholder="Familiya"
                className="border p-2 rounded"
                value={newManager.last_name}
                onChange={(e) =>
                  setNewManager({ ...newManager, last_name: e.target.value })
                }
              />
              <input
                placeholder="Email"
                className="border p-2 rounded col-span-2"
                value={newManager.email}
                onChange={(e) =>
                  setNewManager({ ...newManager, email: e.target.value })
                }
              />
              <input
                type="password"
                placeholder="Password"
                className="border p-2 rounded col-span-2"
                value={newManager.password}
                onChange={(e) =>
                  setNewManager({ ...newManager, password: e.target.value })
                }
              />
              <input
                type="date"
                className="border p-2 rounded col-span-2"
                value={newManager.work_date}
                onChange={(e) =>
                  setNewManager({ ...newManager, work_date: e.target.value })
                }
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setOpenAddModal(false)}
                className="px-4 py-2 border rounded"
              >
                Bekor
              </button>
              <button
                onClick={handleAddManager}
                disabled={adding}
                className="px-4 py-2 bg-black text-white rounded"
              >
                {adding ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
