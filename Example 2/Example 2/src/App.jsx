import { useRef } from "react";

function App() {
  const inputRef = useRef(null);

  function handleClick() {
    console.log(inputRef.current.value);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center" dir="rtl">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          نمایش متن در کنسول
        </h1>
        <div className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            placeholder="متن خود را وارد کنید..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleClick}
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 cursor-pointer"
          >
            نمایش
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-4 text-center">
          برای مشاهده خروجی، کنسول مرورگر را باز کنید (F12)
        </p>
      </div>
    </div>
  );
}

export default App;
