import { useState, useEffect } from "react";
import { Routes, Route, Link, useSearchParams } from "react-router-dom";
import { Copy, Plus, Trash2, Edit2, ArrowLeft, X } from "lucide-react";

// ==================== ПРИГЛАШЕНИЕ ====================
// ==================== ПРИГЛАШЕНИЕ (АДАПТИВНАЯ ВЕРСИЯ) ====================
function Invitation() {
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get("guest") || "";
  const [isFlipped, setIsFlipped] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Обратный отсчёт
  useEffect(() => {
    const weddingDate = new Date("2026-08-09T12:00:00");

    const timer = setInterval(() => {
      const now = new Date();
      const diff = weddingDate - now;

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const displayName = guestName ? `, ${guestName}` : "";

  return (
    <div className="min-h-screen bg-[#F8F1E9] flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-105 sm:rounded-3xl sm:shadow-xl sm:border sm:border-[#E8DFD0] sm:overflow-hidden bg-white">
        
        {/* Таймер */}
        <div className="text-center pt-5 pb-3 bg-white sm:rounded-t-3xl">
          <div className="flex justify-center gap-5 text-[#C9A227] text-sm font-medium">
            <div>{timeLeft.days} <span className="text-[#8B7355]">дней</span></div>
            <div>{timeLeft.hours} <span className="text-[#8B7355]">часов</span></div>
            <div>{timeLeft.minutes} <span className="text-[#8B7355]">мин</span></div>
            <div>{timeLeft.seconds} <span className="text-[#8B7355]">сек</span></div>
          </div>
        </div>

        {/* Карточка */}
        <div className="bg-white">
          {!isFlipped ? (
            // === ЛИЦЕВАЯ СТОРОНА ===
            <div className="px-6 pt-6 pb-8 text-center">
              <div className="text-[#C9A227] text-sm tracking-[3px] mb-2">АВГУСТ 2026</div>

              <h1 className="text-[32px] sm:text-4xl font-serif text-[#3F2E1E] mb-1 leading-none">
                Нурмамат & Элвира
              </h1>
              <div className="text-[#C9A227] text-xl mb-7 font-serif">Урматтуу{displayName}</div>

              <p className="text-[#5C4A3A] mb-8 text-[15px] leading-8 font-['Cormorant_Garamond'] tracking-[0.3px]">
                Сизди биздин үйлөнүү үлпөт тойубузга<br />
                күбөө болуп ак дасторконубузда<br />
                бата берип конок болууга чакырабыз.
              </p>

              <button
                onClick={() => setIsFlipped(true)}
                className="w-full py-4 bg-[#C9A227] active:bg-[#B38B1E] text-white text-[15px] rounded-2xl font-medium transition-all"
              >
                Келүү
              </button>

              <div className="mt-6 text-xs text-[#8B7355]">09 августа 2026 • 12:00</div>
            </div>
          ) : (
            // === ОБОРОТНАЯ СТОРОНА ===
            <div className="px-6 pt-6 pb-8">
              <div className="flex justify-between items-center mb-5">
                <div>
                  <div className="text-[#C9A227] text-sm">АВГУСТ 2026</div>
                  <div className="text-2xl font-serif text-[#3F2E1E]">Место проведения</div>
                </div>
                <button onClick={() => setIsFlipped(false)} className="text-[#8B7355]">
                  <ArrowLeft size={22} />
                </button>
              </div>

              {/* Место */}
              <div className="bg-[#FDF8F0] rounded-2xl p-5 mb-5">
                <div className="font-medium text-[#3F2E1E] mb-1">Кызыл-Коргон, 52</div>
                <div className="text-sm text-[#5C4A3A] leading-snug">
                  село Кызыл-Коргон<br />
                  Мангытский айылный аймак<br />
                  Араванский район, Ошская область
                </div>
              </div>

              {/* Календарь */}
              <div className="bg-[#FDF8F0] rounded-2xl p-5 mb-6">
                <div className="text-center mb-3 text-[#C9A227] text-sm font-medium">09 АВГУСТА 2026</div>
                <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2 text-[#8B7355]">
                  {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => <div key={d}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-sm">
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                    <div
                      key={day}
                      className={`py-1.5 rounded-lg ${day === 9 ? "bg-[#C9A227] text-white font-semibold" : "text-[#3F2E1E]"}`}
                    >
                      {day}
                    </div>
                  ))}
                </div>
              </div>

              {/* Кнопка карты */}
              <button
                onClick={() => setShowMap(true)}
                className="w-full py-4 bg-[#3F2E1E] active:bg-black text-white rounded-2xl font-medium flex items-center justify-center gap-2"
              >
                📍 Открыть карту
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ==================== КАРТА (Bottom Sheet на мобильном) ==================== */}
      {showMap && (
        <div 
          className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center"
          onClick={() => setShowMap(false)}
        >
          <div 
            className="bg-white w-full sm:max-w-180 sm:rounded-3xl rounded-t-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Шапка */}
            <div className="flex justify-between items-center px-5 py-4 border-b">
              <div>
                <div className="font-medium">Место проведения</div>
                <div className="text-sm text-[#8B7355]">Кызыл-Коргон, 52</div>
              </div>
              <button onClick={() => setShowMap(false)} className="text-2xl text-[#8B7355] px-2">×</button>
            </div>

            {/* Карта */}
            <div className="p-2">
              <iframe
                src="https://yandex.ru/map-widget/v1/?um=constructor%3A03b16bf061f5f14097d8f53eff8996a398e7425a73528f7ad10618484aae25a5&amp;source=constructor"
                width="100%"
                height="420"
                frameBorder="0"
                allowFullScreen
                className="rounded-xl"
              ></iframe>
            </div>

            <div className="p-4 text-center text-sm text-[#5C4A3A]">
              Кызыл-Коргон, 52 • Араванский район, Ошская область
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== АДМИН ПАНЕЛЬ ====================
function Admin() {
  const [guests, setGuests] = useState([]);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("weddingGuests");
    if (saved) setGuests(JSON.parse(saved));
  }, []);

  const saveGuests = (newGuests) => {
    setGuests(newGuests);
    localStorage.setItem("weddingGuests", JSON.stringify(newGuests));
  };

  const addGuest = () => {
    if (!newName.trim()) return;
    const newGuest = { id: Date.now(), name: newName.trim() };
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
      g.id === editingId ? { ...g, name: editName.trim() } : g
    );
    saveGuests(updated);
    setEditingId(null);
    setEditName("");
  };

  const copyLink = (name) => {
    const link = `${window.location.origin}/invite?guest=${encodeURIComponent(name)}`;
    navigator.clipboard.writeText(link);
    alert(`Ссылка скопирована:\n\n${link}`);
  };

  return (
    <div className="min-h-screen bg-[#F8F1E9] p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-serif text-[#3F2E1E]">Админ-панель</h1>
            <p className="text-[#8B7355]">Управление гостями и персональными ссылками</p>
          </div>
          <Link to="/" className="text-[#C9A227] hover:underline">← На главную</Link>
        </div>

        {/* Добавление гостя */}
        <div className="bg-white rounded-2xl p-6 mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Имя гостя"
              className="flex-1 border border-[#E8DFD0] rounded-xl px-4 py-3 focus:outline-none focus:border-[#C9A227]"
              onKeyDown={(e) => e.key === "Enter" && addGuest()}
            />
            <button onClick={addGuest} className="px-6 bg-[#C9A227] text-white rounded-xl flex items-center gap-2 font-medium">
              <Plus size={18} /> Добавить
            </button>
          </div>
        </div>

        {/* Таблица гостей */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#FDF8F0]">
              <tr>
                <th className="text-left px-6 py-4 text-[#8B7355]">Гость</th>
                <th className="text-left px-6 py-4 text-[#8B7355]">Персональная ссылка</th>
                <th className="w-20"></th>
              </tr>
            </thead>
            <tbody>
              {guests.length === 0 && (
                <tr><td colSpan="3" className="px-6 py-8 text-center text-[#8B7355]">Пока нет гостей</td></tr>
              )}
              {guests.map((guest) => (
                <tr key={guest.id} className="border-t">
                  <td className="px-6 py-4">
                    {editingId === guest.id ? (
                      <input value={editName} onChange={(e) => setEditName(e.target.value)} className="border px-3 py-1 rounded w-full" />
                    ) : (
                      guest.name
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => copyLink(guest.name)} className="text-[#C9A227] flex items-center gap-2 text-sm">
                      <Copy size={16} /> Скопировать ссылку
                    </button>
                  </td>
                  <td className="px-6 py-4 flex gap-3 justify-end">
                    {editingId === guest.id ? (
                      <button onClick={saveEdit} className="text-green-600 text-sm">Сохранить</button>
                    ) : (
                      <button onClick={() => startEdit(guest)}><Edit2 size={18} /></button>
                    )}
                    <button onClick={() => deleteGuest(guest.id)} className="text-red-400"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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