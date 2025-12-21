import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function GroupsPage() {
  const { token } = useAuth();

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openAddModal, setOpenAddModal] = useState(false);
  const [adding, setAdding] = useState(false);

  const [newGroup, setNewGroup] = useState({
    name: '',
    teacher_id: '',
    start_date: '',
    end_date: '',
    student_count: 0,
  });

  // ================= FETCH GROUPS =================
  const fetchGroups = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        'https://admin-crm.onrender.com/api/group/get-all-groups',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setGroups(res.data.data || []);
    } catch (error) {
      console.error('Guruhlarni olishda xato:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroups();
  }, [token]);

  // ================= ADD GROUP =================
  const handleAddGroup = async () => {
    const { name, teacher_id, start_date, end_date } = newGroup;
    if (!name || !teacher_id || !start_date || !end_date) {
      alert('Iltimos barcha maydonlarni to‘ldiring');
      return;
    }

    try {
      setAdding(true);
      const res = await axios.post(
        'https://admin-crm.onrender.com/api/group/create-group',
        newGroup,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setGroups((prev) => [...prev, res.data.data]);
      setNewGroup({
        name: '',
        teacher_id: '',
        start_date: '',
        end_date: '',
        student_count: 0,
      });
      setOpenAddModal(false);
    } catch (error) {
      console.error('Guruh qo‘shishda xato:', error);
      alert('Guruh qo‘shishda xato');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-black">Yuklanmoqda...</div>;
  }

  return (
    <div className="min-h-screen bg-white text-black p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Guruhlar ro‘yxati</h1>
        <button
          onClick={() => setOpenAddModal(true)}
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          + Yangi guruh
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left border-b">Guruh nomi</th>
              <th className="p-3 text-left border-b">O‘qituvchi ID</th>
              <th className="p-3 text-left border-b">Boshlanish</th>
              <th className="p-3 text-left border-b">Tugash</th>
              <th className="p-3 text-left border-b">Talabalar soni</th>
            </tr>
          </thead>

          <tbody>
            {groups.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  Ma’lumot topilmadi
                </td>
              </tr>
            ) : (
              groups.map((group) => (
                <tr
                  key={group.id}
                  className="border-b border-gray-200 hover:bg-gray-100 transition"
                >
                  <td className="p-3">{group.name}</td>
                  <td className="p-3">{group.teacher_id}</td>
                  <td className="p-3">{group.start_date}</td>
                  <td className="p-3">{group.end_date}</td>
                  <td className="p-3">{group.student_count}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ADD GROUP MODAL */}
      {openAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white text-black p-6 rounded w-full max-w-lg shadow-lg">
            <h2 className="text-lg font-bold mb-4">Yangi guruh qo‘shish</h2>

            <div className="flex flex-col gap-3 mb-5">
              <input
                type="text"
                placeholder="Guruh nomi"
                value={newGroup.name}
                onChange={(e) =>
                  setNewGroup({ ...newGroup, name: e.target.value })
                }
                className="border px-3 py-2 rounded outline-none"
              />
              <input
                type="text"
                placeholder="O‘qituvchi ID"
                value={newGroup.teacher_id}
                onChange={(e) =>
                  setNewGroup({ ...newGroup, teacher_id: e.target.value })
                }
                className="border px-3 py-2 rounded outline-none"
              />
              <input
                type="date"
                value={newGroup.start_date}
                onChange={(e) =>
                  setNewGroup({ ...newGroup, start_date: e.target.value })
                }
                className="border px-3 py-2 rounded outline-none"
              />
              <input
                type="date"
                value={newGroup.end_date}
                onChange={(e) =>
                  setNewGroup({ ...newGroup, end_date: e.target.value })
                }
                className="border px-3 py-2 rounded outline-none"
              />
              <input
                type="number"
                placeholder="Talabalar soni"
                value={newGroup.student_count}
                onChange={(e) =>
                  setNewGroup({
                    ...newGroup,
                    student_count: Number(e.target.value),
                  })
                }
                className="border px-3 py-2 rounded outline-none"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setOpenAddModal(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100 transition"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleAddGroup}
                disabled={adding}
                className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
              >
                {adding ? 'Qo‘shilmoqda...' : 'Qo‘shish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
