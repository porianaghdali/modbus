export default function Input({ name, value, onChange, darkMode = false }) {
  return (
    <div className="grid w-full gap-1 relative">
      <label
        className={`p-1 text-xs left-2 -translate-y-[50%] absolute ${
          darkMode ? "bg-transparent text-white" : "bg-white text-gray-700 p-1"
        }`}
      >
        {name}
      </label>
      <input
        className={`border w-full px-4 py-2 rounded-2xl focus:outline-none focus:ring-0
          ${darkMode 
            ? "bg-gray-800 border-gray-600 text-white placeholder-gray-400" 
            : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
          }`}
        type="text"
        name={name}
        id={name}
        value={value}       // مقدار کنترل شده
        onChange={onChange} // تابع تغییر
      />
    </div>
  );
}
