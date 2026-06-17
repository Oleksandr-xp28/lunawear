export default function Payment() {
  return (
    <div className="max-w-[1210px] mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-[#86654f] text-3xl font-extrabold mb-6">Оплата</h1>
        <div className="text-[#3d2b1f] space-y-6 text-sm leading-relaxed">
          <div className="bg-white rounded-2xl p-6 border border-[#f3daca]">
            <h2 className="text-[#86654f] font-semibold text-lg mb-3">Способи оплати</h2>
            <ul className="space-y-2">
              <li>✓ Оплата при отриманні (накладений платіж)</li>
              <li>✓ Банківська картка онлайн</li>
              <li>✓ Переказ на картку</li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#f3daca]">
            <h2 className="text-[#86654f] font-semibold text-lg mb-3">Доставка</h2>
            <ul className="space-y-2">
              <li>✓ Нова Пошта — 1-3 дні</li>
              <li>✓ Укрпошта — 3-7 днів</li>
              <li>✓ Кур'єр по Києву — наступного дня</li>
            </ul>
          </div>
          <p className="text-[#a08070]">Доставка безкоштовна при замовленні від 2000 ₴.</p>
        </div>
      </div>
    </div>
  )
}
