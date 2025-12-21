import React, { useState } from 'react';
import { createAdmin } from '../services/admin.service';

export default function AddAdminModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: 'Admin',
    status: 'faol',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createAdmin(form);
      onSuccess();
      onClose();
    } catch (err) {
      console.error('Admin qo‘shishda xato:', err);
    }
  };

  return (
    <div className="fixed inset-0  flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded w-96 text-black shadow-lg"
      >
        <h3 className="text-lg font-semibold mb-4">Admin qo‘shish</h3>

        <input
          name="firstName"
          placeholder="Ism"
          className="w-full mb-3 p-2 rounded border border-gray-300 bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />
        <input
          name="lastName"
          placeholder="Familiya"
          className="w-full mb-3 p-2 rounded border border-gray-300 bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          className="w-full mb-3 p-2 rounded border border-gray-300 bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />

        <div className="flex justify-end gap-2 mt-4">
          <button
            type="button"
            onClick={onClose}
            className="border border-gray-400 px-4 py-2 rounded hover:bg-gray-100 transition"
          >
            Bekor
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Saqlash
          </button>
        </div>
      </form>
    </div>
  );
}
