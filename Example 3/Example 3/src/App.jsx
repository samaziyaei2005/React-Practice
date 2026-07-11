import UserList from "./components/UserList";

const users = [
  { id: 1, name: "علی محمدی", age: 28, city: "تهران" },
  { id: 2, name: "مریم احمدی", age: 34, city: "اصفهان" },
  { id: 3, name: "رضا کریمی", age: 22, city: "شیراز" },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4" dir="rtl">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
        لیست کاربران
      </h1>
      <div className="max-w-2xl mx-auto">
        <UserList users={users} />
      </div>
    </div>
  );
}

export default App;
