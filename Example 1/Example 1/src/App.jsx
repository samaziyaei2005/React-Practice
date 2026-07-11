import ProductCard from "./components/ProductCard";

const products = [
  {
    id: 1,
    name: "هدفون بی‌سیم",
    price: 1500000,
    description: "هدفون بی‌سیم با کیفیت صدای عالی و باتری ۲۰ ساعته، مناسب برای استفاده روزانه.",
  },
  {
    id: 2,
    name: "کیبورد مکانیکی",
    price: 2800000,
    description: "کیبورد مکانیکی با سوییچ‌های آبی، نورپردازی RGB و طراحی ارگونومیک.",
  },
  {
    id: 3,
    name: "ماوس گیمینگ",
    price: 950000,
    description: "ماوس گیمینگ با سنسور ۱۶۰۰۰ DPI، وزن قابل تنظیم و ۶ دکمه قابل برنامه‌ریزی.",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4" dir="rtl">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
        لیست محصولات
      </h1>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
