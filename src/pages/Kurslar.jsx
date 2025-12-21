import { useState } from 'react';
import KursCard from '../components/KursCard';
import AddCourseModal from '../components/AddCourseModal';

export default function Kurslar() {
  const [courses, setCourses] = useState([
    {
      name: 'Backend',
      desc: 'Backend',
      price: '1,400,000 UZS',
      duration: '8 oy',
      students: 15,
      freeze: false,
    },
    {
      name: 'Ingliz tili',
      desc: 'Yangi kurs',
      price: '1,000,000 UZS',
      duration: '1 yil',
      students: 15,
      freeze: false,
    },
  ]);

  const [openModal, setOpenModal] = useState(false);

  const handleAdd = (course) => setCourses([...courses, course]);
  const handleEdit = (course) => alert('Edit: ' + course.name);
  const handleDelete = (course) =>
    setCourses(courses.filter((c) => c !== course));
  const handleFreeze = (course) => {
    setCourses(
      courses.map((c) => (c === course ? { ...c, freeze: !c.freeze } : c))
    );
  };

  return (
    <div className="min-h-screen bg-white text-black p-6 text-white flex flex-col gap-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl text-black font-bold">Kurslar</h1>
        <button
          onClick={() => setOpenModal(true)}
          className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
        >
          + Kurs qo‘shish
        </button>
      </div>

      {/* COURSES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courses.map((course, idx) => (
          <KursCard
            key={idx}
            kurs={course}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onFreeze={handleFreeze}
            className=" bg-white"
          />
        ))}
      </div>

      {/* MODAL */}
      <AddCourseModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onAdd={handleAdd}
      />
    </div>
  );
}
