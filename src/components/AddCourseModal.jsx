export default function AddCourseModal({ open, onClose, onAdd }) {
  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const newCourse = {
      name: form.name.value,
      desc: form.desc.value,
      price: form.price.value,
      duration: form.duration.value,
      students: form.students.value,
    };
    onAdd(newCourse);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-white flex justify-center items-center">
      <div className="bg-gray-900 p-6 rounded-lg w-96">
        <h2 className="text-lg font-bold mb-4">Yangi Kurs Qo'shish</h2>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Kurs nomi"
            className="p-2 rounded bg-gray-800"
            required
          />
          <input
            type="text"
            name="desc"
            placeholder="Kurs tavsifi"
            className="p-2 rounded bg-gray-800"
          />
          <input
            type="text"
            name="price"
            placeholder="Narxi (UZS)"
            className="p-2 rounded bg-gray-800"
          />
          <input
            type="text"
            name="duration"
            placeholder="Davomiyligi"
            className="p-2 rounded bg-gray-800"
          />
          <input
            type="number"
            name="students"
            placeholder="Studentlar soni"
            className="p-2 rounded bg-gray-800"
          />
          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border hover:bg-gray-700"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Saqlash
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
