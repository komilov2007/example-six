import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function TeachersPage() {
  const { token } = useAuth();

  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openInfo, setOpenInfo] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await axios.get(
          'https://admin-crm.onrender.com/api/teacher/get-all-teachers',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setTeachers(res.data.data || []);
      } catch (error) {
        console.error('Ustozlarni olishda xato:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm('Ustozni o‘chirmoqchimisiz?')) return;

    try {
      await axios.delete(
        `https://admin-crm.onrender.com/api/teacher/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTeachers((prev) => prev.filter((t) => t.id !== id));
    } catch (error) {
      console.error('O‘chirishda xato:', error);
    }
  };

  if (loading) {
    return <div className="p-6 text-black">Yuklanmoqda...</div>;
  }

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <h1 className="text-2xl font-bold mb-6">Ustozlar ro‘yxati</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left border-b border-gray-300">Ism</th>
              <th className="p-3 text-left border-b border-gray-300">
                Familiya
              </th>
              <th className="p-3 text-left border-b border-gray-300">Email</th>
              <th className="p-3 text-left border-b border-gray-300">Holat</th>
              <th className="p-3 text-left border-b border-gray-300">
                Amallar
              </th>
            </tr>
          </thead>

          <tbody>
            {teachers.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="p-4 text-center text-gray-500 border-b"
                >
                  Ma’lumot topilmadi
                </td>
              </tr>
            ) : (
              teachers.map((teacher) => (
                <tr
                  key={teacher.id}
                  className="border-b border-gray-200 hover:bg-gray-100 transition"
                >
                  <td className="p-3">{teacher.first_name || '-'}</td>
                  <td className="p-3">{teacher.last_name || '-'}</td>
                  <td className="p-3">{teacher.email}</td>
                  <td className="p-3 capitalize">{teacher.status}</td>
                  <td className="p-3">
                    <button
                      onClick={() => {
                        setSelectedTeacher(teacher);
                        setOpenInfo(true);
                      }}
                      className="px-3 py-1 border rounded hover:bg-gray-200 transition"
                    >
                      Batafsil
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {openInfo && selectedTeacher && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white text-black p-6 rounded w-full max-w-md shadow-lg">
            <h2 className="text-lg font-bold mb-4">Ustoz ma’lumotlari</h2>

            <p className="mb-2">
              <b>Ism:</b> {selectedTeacher.first_name}
            </p>
            <p className="mb-2">
              <b>Familiya:</b> {selectedTeacher.last_name}
            </p>
            <p className="mb-2">
              <b>Email:</b> {selectedTeacher.email}
            </p>
            <p className="mb-4">
              <b>Holat:</b>{' '}
              <span className="capitalize">{selectedTeacher.status}</span>
            </p>

            <div className="flex justify-between">
              <button
                onClick={() => {
                  setOpenInfo(false);
                  setSelectedTeacher(null);
                }}
                className="px-4 py-2 border rounded hover:bg-gray-100 transition"
              >
                Yopish
              </button>

              <button
                onClick={() => {
                  handleDelete(selectedTeacher.id);
                  setOpenInfo(false);
                }}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
              >
                O‘chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
