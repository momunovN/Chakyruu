import { useState, useEffect } from "react";
import { Routes, Route, Link, useSearchParams } from "react-router-dom";
import { Copy, Plus, Trash2, Edit2, ArrowLeft } from "lucide-react";

// ==================== ПЕРСОНАЛЬНОЕ ПРИГЛАШЕНИЕ ====================
function Invitation() {
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get("guest") || "";
  const [isFlipped, setIsFlipped] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Живой обратный отсчёт до 15 августа 2026
  useEffect(() => {
    const weddingDate = new Date("2026-08-09T12:00:00");

    const timer = setInterval(() => {
      const now = new Date();
      const diff = weddingDate - now;

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const displayName = guestName ? `, ${guestName}` : "";

  return (
    <div className="min-h-screen bg-[#F8F1E9] flex items-center justify-center p-4">
      <div className="max-w-105 w-full">
        {/* Шапка с таймером */}
        <div className="text-center mb-6">
          <div className="flex justify-center gap-6 text-[#C9A227] text-sm font-medium">
            <div>
              {timeLeft.days} <span className="text-[#8B7355]">дней</span>
            </div>
            <div>
              {timeLeft.hours} <span className="text-[#8B7355]">часов</span>
            </div>
            <div>
              {timeLeft.minutes} <span className="text-[#8B7355]">мин</span>
            </div>
            <div>
              {timeLeft.seconds} <span className="text-[#8B7355]">сек</span>
            </div>
          </div>
        </div>

        {/* Карточка приглашения */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#E8DFD0]">
          {!isFlipped ? (
            // === ЧАКЫРУУ 1 (лицевая) ===
            <div className="p-8 text-center">
              <div className="text-[#C9A227] text-sm tracking-[3px] mb-2">
                АВГУСТ 2026
              </div>

              <h1 className="text-4xl font-serif text-[#3F2E1E] mb-1">
                Нурмамат & Элвира
              </h1>
              <div className="text-[#C9A227] text-xl mb-6">
                Урматтуу{displayName}
              </div>
              <p className="text-[#FF914D] leading-9 mb-8 text-[15px] font-normal font-['Cormorant_Garamond']  tracking-[0.3px]">
                Сизди биздин үйлөнүү үлпөт тойубузга
                <br />
                күбөө болуп ак дасторконубузда
                <br />
                бата берип конок болууга чакырабыз.
              </p>

              <button
                onClick={() => setIsFlipped(true)}
                className="px-10 py-3 bg-[#C9A227] hover:bg-[#B38B1E] text-white rounded-full font-medium transition-all active:scale-[0.985]"
              >
                Келүү
              </button>

              <div className="mt-8 text-xs text-[#8B7355]">
                09 августа 2026 • 12:00 • Ош
              </div>
            </div>
          ) : (
            // === ЧАКЫРУУ 2 (оборотная) ===
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <div className="text-[#C9A227] text-sm">АВГУСТ 2026</div>
                  <div className="text-2xl font-serif text-[#3F2E1E]">
                    Календарь
                  </div>
                </div>
                <button
                  onClick={() => setIsFlipped(false)}
                  className="text-[#8B7355] hover:text-[#3F2E1E]"
                >
                  <ArrowLeft size={20} />
                </button>
              </div>

              {/* Календарь */}
              <div className="bg-[#FDF8F0] rounded-2xl p-5 mb-6">
                <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2 text-[#8B7355]">
                  {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center">
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                    <div
                      key={day}
                      className={`py-1.5 rounded-lg text-sm ${day === 9 ? "bg-[#C9A227] text-white font-semibold" : "text-[#3F2E1E]"}`}
                    >
                      {day}
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center text-[#5C4A3A] text-sm mb-6">
                09 августа 2026, вторник
                <br />
                12:00 • Ош
              </div>

              <button
                onClick={() =>
                  alert("Спасибо! Мы свяжемся с вами для подтверждения.")
                }
                className="w-full py-3 bg-[#3F2E1E] hover:bg-black text-white rounded-full font-medium transition-all"
              >
                Жабуу
              </button>
            </div>
          )}
        </div>

        <div className="text-center mt-6 text-xs text-[#8B7355]">
          Нурмамат & Элвира • 2026
        </div>
      </div>
    </div>
  );
}

// ==================== АДМИН ПАНЕЛЬ ====================
function Admin() {
  const [guests, setGuests] = useState([]);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  // Загрузка из localStorage
  useEffect(() => {
    const saved = localStorage.getItem("weddingGuests");
    if (saved) setGuests(JSON.parse(saved));
  }, []);

  // Сохранение в localStorage
  const saveGuests = (newGuests) => {
    setGuests(newGuests);
    localStorage.setItem("weddingGuests", JSON.stringify(newGuests));
  };

  const addGuest = () => {
    if (!newName.trim()) return;
    const newGuest = {
      id: Date.now(),
      name: newName.trim(),
    };
    saveGuests([...guests, newGuest]);
    setNewName("");
  };

  const deleteGuest = (id) => {
    saveGuests(guests.filter((g) => g.id !== id));
  };

  const startEdit = (guest) => {
    setEditingId(guest.id);
    setEditName(guest.name);
  };

  const saveEdit = () => {
    if (!editName.trim()) return;
    const updated = guests.map((g) =>
      g.id === editingId ? { ...g, name: editName.trim() } : g,
    );
    saveGuests(updated);
    setEditingId(null);
    setEditName("");
  };

  const copyLink = (name) => {
    const link = `${window.location.origin}/invite?guest=${encodeURIComponent(name)}`;
    navigator.clipboard.writeText(link);
    alert(`Ссылка скопирована!\n\n${link}`);
  };

  return (
    <div className="min-h-screen bg-[#F8F1E9] p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif text-[#3F2E1E]">Админ-панель</h1>
            <p className="text-[#8B7355]">
              Управление гостями и персональными ссылками
            </p>
          </div>
          <Link
            to="/"
            className="text-[#C9A227] hover:underline flex items-center gap-2"
          >
            ← На главную
          </Link>
        </div>

        {/* Добавление гостя */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <div className="flex gap-3">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Имя гостя"
              className="flex-1 border border-[#E8DFD0] rounded-xl px-4 py-3 focus:outline-none focus:border-[#C9A227]"
              onKeyDown={(e) => e.key === "Enter" && addGuest()}
            />
            <button
              onClick={addGuest}
              className="px-6 bg-[#C9A227] hover:bg-[#B38B1E] text-white rounded-xl flex items-center gap-2 font-medium"
            >
              <Plus size={18} /> Добавить
            </button>
          </div>
        </div>

        {/* Таблица гостей */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#FDF8F0]">
              <tr>
                <th className="text-left px-6 py-4 text-[#8B7355] font-normal">
                  Гость
                </th>
                <th className="text-left px-6 py-4 text-[#8B7355] font-normal">
                  Персональная ссылка
                </th>
                <th className="w-24"></th>
              </tr>
            </thead>
            <tbody>
              {guests.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="px-6 py-8 text-center text-[#8B7355]"
                  >
                    Пока нет гостей. Добавьте первого!
                  </td>
                </tr>
              )}
              {guests.map((guest) => (
                <tr key={guest.id} className="border-t border-[#F0E6D9]">
                  <td className="px-6 py-4">
                    {editingId === guest.id ? (
                      <input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="border px-3 py-1 rounded-lg w-full"
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                      />
                    ) : (
                      <span className="font-medium text-[#3F2E1E]">
                        {guest.name}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => copyLink(guest.name)}
                      className="flex items-center gap-2 text-[#C9A227] hover:text-[#B38B1E] text-sm"
                    >
                      <Copy size={16} /> Скопировать ссылку
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 justify-end">
                      {editingId === guest.id ? (
                        <button onClick={saveEdit} className="text-green-600">
                          Сохранить
                        </button>
                      ) : (
                        <button
                          onClick={() => startEdit(guest)}
                          className="text-[#8B7355] hover:text-[#3F2E1E]"
                        >
                          <Edit2 size={18} />
                        </button>
                      )}
                      <button
                        onClick={() => deleteGuest(guest.id)}
                        className="text-red-400 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-[#8B7355] mt-4 text-center">
          Ссылки работают даже без интернета (данные в браузере гостя)
        </p>
      </div>
    </div>
  );
}

// ==================== ГЛАВНЫЙ КОМПОНЕНТ ====================
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Invitation />} />
      <Route path="/invite" element={<Invitation />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}
