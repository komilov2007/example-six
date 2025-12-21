import { useState } from "react";
import {
  Users,
  BookOpen,
  Wallet,
  Plus,
  Minus,
  Trash2,
} from "lucide-react";

export default function Asosiy() {
  /* ================= STATES ================= */
  const [students, setStudents] = useState(1245);

  const [courses, setCourses] = useState([
    { id: 1, name: "Frontend React", percent: 70 },
    { id: 2, name: "Backend Node.js", percent: 55 },
  ]);

  const [payments, setPayments] = useState([
    { id: 1, name: "Aliyev Jamshid", amount: 1200000 },
    { id: 2, name: "Karimova Dilnoza", amount: 900000 },
  ]);

  const [newCourse, setNewCourse] = useState("");
  const [paymentForm, setPaymentForm] = useState({ name: "", amount: "" });

  /* ================= CALCULATIONS ================= */
  const income = payments.reduce((a, b) => a + b.amount, 0);

  /* ================= FUNCTIONS ================= */
  const addCourse = () => {
    if (!newCourse) return;
    setCourses([
      ...courses,
      { id: Date.now(), name: newCourse, percent: 0 },
    ]);
    setNewCourse("");
  };

  const removeCourse = (id) =>
    setCourses(courses.filter((c) => c.id !== id));

  const changeProgress = (id, value) =>
    setCourses(
      courses.map((c) =>
        c.id === id
          ? {
              ...c,
              percent: Math.min(100, Math.max(0, c.percent + value)),
            }
          : c
      )
    );

  const addPayment = () => {
    if (!paymentForm.name || !paymentForm.amount) return;

    setPayments([
      ...payments,
      {
        id: Date.now(),
        name: paymentForm.name,
        amount: Number(paymentForm.amount),
      },
    ]);
    setPaymentForm({ name: "", amount: "" });
  };

  const removePayment = (id) =>
    setPayments(payments.filter((p) => p.id !== id));

  /* ================= UI ================= */
  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold">🎓 O‘quv markazi Dashboard</h1>

      {/* ===== STATS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Stat title="O‘quvchilar" value={students} icon={<Users />} />
        <Stat title="Kurslar" value={courses.length} icon={<BookOpen />} />
        <Stat
          title="Daromad"
          value={`${income.toLocaleString()} so‘m`}
          icon={<Wallet />}
        />
      </div>

      {/* ===== COURSES ===== */}
      <Section title="📚 Kurslar">
        <div className="flex gap-3 mb-4">
          <input
            value={newCourse}
            onChange={(e) => setNewCourse(e.target.value)}
            placeholder="Yangi kurs nomi"
            className="input"
          />
          <button onClick={addCourse} className="btn-primary">
            Qo‘shish
          </button>
        </div>

        {courses.map((c) => (
          <div
            key={c.id}
            className="p-4 border rounded-lg mb-3 dark:border-gray-700"
          >
            <div className="flex justify-between mb-2">
              <span className="font-medium">{c.name}</span>
              <button onClick={() => removeCourse(c.id)}>
                <Trash2 className="text-red-500" size={18} />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => changeProgress(c.id, -5)}>
                <Minus size={16} />
              </button>

              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded">
                <div
                  className="h-2 bg-blue-500 rounded"
                  style={{ width: `${c.percent}%` }}
                />
              </div>

              <button onClick={() => changeProgress(c.id, 5)}>
                <Plus size={16} />
              </button>

              <span className="text-sm">{c.percent}%</span>
            </div>
          </div>
        ))}
      </Section>

      {/* ===== PAYMENTS ===== */}
      <Section title="💳 To‘lovlar">
        <div className="grid md:grid-cols-3 gap-3 mb-4">
          <input
            placeholder="Ism"
            value={paymentForm.name}
            onChange={(e) =>
              setPaymentForm({ ...paymentForm, name: e.target.value })
            }
            className="input"
          />
          <input
            placeholder="Summa"
            type="number"
            value={paymentForm.amount}
            onChange={(e) =>
              setPaymentForm({ ...paymentForm, amount: e.target.value })
            }
            className="input"
          />
          <button onClick={addPayment} className="btn-primary">
            To‘lov qo‘shish
          </button>
        </div>

        {payments.map((p) => (
          <div
            key={p.id}
            className="flex justify-between items-center p-3 border rounded dark:border-gray-700 mb-2"
          >
            <span>{p.name}</span>
            <div className="flex items-center gap-4">
              <span>{p.amount.toLocaleString()} so‘m</span>
              <button onClick={() => removePayment(p.id)}>
                <Trash2 className="text-red-500" size={18} />
              </button>
            </div>
          </div>
        ))}
      </Section>
    </div>
  );
}

/* ================= SMALL COMPONENTS ================= */

function Stat({ title, value, icon }) {
  return (
    <div className="flex items-center gap-4 p-5 bg-white dark:bg-gray-800 rounded-xl shadow">
      <div className="p-3 bg-blue-600 text-white rounded-lg">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-xl font-bold">{value}</h3>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <h2 className="font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );
}
