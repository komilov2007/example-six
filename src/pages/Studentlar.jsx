import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function StudentsPage() {
  const { token } = useAuth();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');

  const fetchStudents = async () => {
    try {
      setLoading(true);

      const params = {};
      if (search) params.search = search;
      if (status !== 'all') params.status = status;

      const res = await axios.get(
        'https://admin-crm.onrender.com/api/student/get-all-students',
        {
          params,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStudents(res.data.data || []);
    } catch (error) {
      console.error('Studentlarni olishda xato:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [search, status]);

  return (
    <div className="min-h-screen bg-white text-black p-6">
      {/* HEADER */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Studentlar ro‘yxati</h1>

        <div className="flex gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Ism bo‘yicha qidirish"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 px-3 py-2 rounded outline-none focus:ring-2 focus:ring-gray-300"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 px-3 py-2 rounded outline-none"
          >
            <option value="all">Barchasi</option>
            <option value="faol">Faol</option>
            <option value="tatilda">Ta’til’da</option>
            <option value="yakunlandi">Yakunlandi</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left border-b border-gray-300">Ism</th>
              <th className="p-3 text-left border-b border-gray-300">
                Familiya
              </th>
              <th className="p-3 text-left border-b border-gray-300">
                Telefon raqam
              </th>
              <th className="p-3 text-left border-b border-gray-300">
                Guruhlar soni
              </th>
              <th className="p-3 text-left border-b border-gray-300">Holat</th>
              <th className="p-3 text-left border-b border-gray-300">
                Amallar
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  Yuklanmoqda...
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  Ma’lumot topilmadi
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr
                  key={student.id}
                  className="border-b border-gray-200 hover:bg-gray-100 transition"
                >
                  <td className="p-3">{student.first_name}</td>
                  <td className="p-3">{student.last_name}</td>
                  <td className="p-3">{student.phone}</td>
                  <td className="p-3">{student.course || 0}</td>
                  <td className="p-3 capitalize">{student.status}</td>
                  <td className="p-3">
                    <button className="px-3 py-1 border rounded hover:bg-gray-200 transition">
                      ...
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
