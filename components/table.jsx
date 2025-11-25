export default function Table({ name, darkMode = false,result }) {
  console.log(result);
  return (
    <div className={`flex flex-col w-full gap-1 relative`}>
      <label
        className={`p-1 text-xs left-2 -translate-y-[50%] absolute ${
          darkMode ? "bg-transparent text-white " : "bg-white text-gray-700"
        }`}
      >
        {name}
      </label>

      <div
        className={`border rounded-2xl p-2 pt-4 ${
          darkMode ? "border-gray-600 bg-gray-800" : "border-gray-300 bg-white"
        }`}
      >
        {/* Header */}
        <div
          className={`grid grid-cols-2 font-semibold rounded-xl ${
            darkMode ? "bg-gray-700" : "bg-gray-100"
          }`}
        >
          <div className="p-2 text-center text-blue-500">Register</div>
          <div className="p-2 text-center text-blue-500">Value</div>
        </div>

        {/* Scrollable body */}
        <div
  className={`grid grid-cols-2 auto-rows-min overflow-y-auto max-h-[130px] mt-1 scrollbar-thin ${
    darkMode
      ? "scrollbar-thumb-gray-600 scrollbar-track-gray-800"
      : "scrollbar-thumb-gray-400 scrollbar-track-gray-100"
  }`}
>
  {Object.entries(result).map(([key, value]) => (
    <>
      <div
        key={key + "-register"}
        className={`p-2 text-center border-t ${
          darkMode ? "border-gray-600 text-white" : "border-gray-300 text-gray-900"
        }`}
      >
        {key}
      </div>
      <div
        key={key + "-value"}
        className={`p-2 text-center border-t ${
          darkMode ? "border-gray-600 text-white" : "border-gray-300 text-gray-900"
        }`}
      >
        {value.toString()}
      </div>
    </>
  ))}
</div>

      </div>
    </div>
  );
}
