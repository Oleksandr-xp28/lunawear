export default function Returns() {
  return (
    <div className="max-w-[1210px] mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-[#86654f] text-3xl font-extrabold mb-6">Повернення та обмін</h1>
        <div className="text-[#3d2b1f] space-y-6 text-sm leading-relaxed">
          <div className="bg-white rounded-2xl p-6 border border-[#f3daca]">
            <h2 className="text-[#86654f] font-semibold text-lg mb-3">Умови повернення</h2>
            <ul className="space-y-2">
              <li>✓ Повернення протягом 14 днів з дня отримання</li>
              <li>✓ Товар має бути в оригінальній упаковці</li>
              <li>✓ Товар без слідів використання</li>
              <li>✓ Наявність чека або підтвердження замовлення</li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#f3daca]">
            <h2 className="text-[#86654f] font-semibold text-lg mb-3">Як повернути товар?</h2>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Зв'яжіться з нами для отримання номера повернення</li>
              <li>Упакуйте товар в оригінальну упаковку</li>
              <li>Відправте посилку на нашу адресу</li>
              <li>Кошти повертаємо протягом 5-7 робочих днів</li>
            </ol>
          </div>
          <p className="text-[#a08070]">Товари зі знижками та розпродажу поверненню не підлягають.</p>
        </div>
      </div>
    </div>
  )
}
