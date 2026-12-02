// Fixture de teste: tem de propósito vários problemas que o verificador deve acusar.
export function Card() {
  return (
    <div
      className="p-[13px] rounded-[10px] text-[10px] bg-[#7c3aed] transition-all z-[9999] dark:bg-black dark:text-white dark:border-gray-700 dark:ring-0"
      onClick={() => {}}
    >
      <select>
        <option>a</option>
      </select>
      <input type="date" />
      <img src="/a.png" />
    </div>
  );
}
