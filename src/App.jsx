// src/App.jsx
import React, { useState } from "react";
import { ShoppingBag, ArrowRight, Trash2, Heart, Check, HelpCircle } from "lucide-react";

export default function App() {
  // 分頁狀態: 'home' | 'products' | 'lab' | 'cta'
  const [currentTab, setCurrentTab] = useState("home");
  // 產品過濾標籤: 'all' | 'classic' | 'special' | 'limited'
  const [productFilter, setProductFilter] = useState("all");
  // 購物車與聯絡表單狀態
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [discount, setDiscount] = useState(0);

  // 自製研發室客製參數
  const [labOptions, setLabOptions] = useState({
    baseName: "原味小麥",
    baseColor: "#E6A15C",
    creamName: "北海道生乳",
    creamColor: "#FFFBF2",
    creamPrice: 0,
    sprinkle: "none",
    sprinkleColor: "#FFB7B2",
    sprinkleColor2: "#B5EAD7",
    drizzle: false
  });

  // 聯絡表單參數
  const [orderForm, setOrderForm] = useState({
    name: "",
    phone: "",
    pickupTime: "",
    store: "taipei",
    memo: "",
    coupon: ""
  });

  // 靜態商品列表
  const products = [
    { id: 'p1', name: '十勝原味生乳甜甜圈', category: '經典熱賣', filterTag: 'classic', price: 65, desc: '最熱銷的第一名！北海道十勝鮮乳，爆漿口感讓人一口難忘。' },
    { id: 'p2', name: '小樽極黑可可生乳甜甜圈', category: '風味特調', filterTag: 'special', price: 75, desc: '比利時 72% 苦甜可可，生乳完美結合，苦甜中帶着微醺氣息。' },
    { id: 'p3', name: '靜岡抹茶紅豆生乳甜甜圈', category: '經典熱賣', filterTag: 'classic', price: 80, desc: '宇治抹茶加上香甜綿密萬丹蜜紅豆，日系風味最為道地。' },
    { id: 'p4', name: '初戀草莓脆脆生乳甜甜圈', category: '季節限定', filterTag: 'limited', price: 85, desc: '季節限定，香濃粉嫩草莓外皮點綴上香甜乾燥草莓乾。' }
  ];

  // 購物車邏輯
  const addToCart = (product) => {
    const found = cart.find(item => item.id === product.id);
    if (found) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const changeQty = (item, amt) => {
    const updated = item.quantity + amt;
    if (updated <= 0) {
      setCart(cart.filter(c => c.id !== item.id));
    } else {
      setCart(cart.map(c => c.id === item.id ? { ...c, quantity: updated } : c));
    }
  };

  const getCartCount = () => cart.reduce((t, i) => t + i.quantity, 0);
  const getCartTotal = () => cart.reduce((t, i) => t + (i.price * i.quantity), 0);
  const getFinalTotal = () => getCartTotal() - Math.round(getCartTotal() * discount);

  // 研發定製甜甜圈加入購物車
  const addLabToCart = () => {
    let price = 60 + labOptions.creamPrice;
    if (labOptions.sprinkle !== "none") price += 5;
    if (labOptions.drizzle) price += 10;

    const customProduct = {
      id: "lab-" + Date.now(),
      name: `自研【${labOptions.baseName} × ${labOptions.creamName}】生乳圈`,
      price: price,
      category: "客製化",
      quantity: 1
    };
    setCart([...cart, customProduct]);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* 導覽列 */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#FFF0F0] h-20">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentTab("home")}>
            <span className="text-3xl">🍩</span>
            <div className="flex flex-col">
              <span className="font-bold text-2xl text-[#6D4C41]">Haru Donut</span>
              <span className="text-[10px] tracking-widest text-[#6D4C41]/60 -mt-1 font-semibold">晴空生乳甜甜圈</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => setCurrentTab("home")} className={`text-sm font-bold ${currentTab === "home" ? "text-[#FFB7B2]" : "text-[#6D4C41]"}`}>首頁介紹</button>
            <button onClick={() => setCurrentTab("products")} className={`text-sm font-bold ${currentTab === "products" ? "text-[#FFB7B2]" : "text-[#6D4C41]"}`}>美味產品</button>
            <button onClick={() => setCurrentTab("lab")} className={`text-sm font-bold ${currentTab === "lab" ? "text-[#FFB7B2]" : "text-[#6D4C41]"}`}>配方研究室</button>
            <button onClick={() => setCurrentTab("cta")} className={`text-sm font-bold ${currentTab === "cta" ? "text-[#FFB7B2]" : "text-[#6D4C41]"}`}>線上訂購</button>
          </nav>
          <button onClick={() => setIsCartOpen(true)} className="relative p-2.5 rounded-full bg-[#FFF0F0] text-[#6D4C41] hover:bg-[#FFB7B2]/20 transition-all">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-[#FFB7B2] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">{getCartCount()}</span>
          </button>
        </div>
      </header>

      {/* 主畫面切換 */}
      <main className="flex-grow">
        {currentTab === "home" && (
          <section className="py-20 bg-gradient-to-b from-[#FFF0F0] to-[#FFFDF9]">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#FFB7B2]/40 text-xs font-bold text-[#FFB7B2]">🇯🇵 北海道生乳 100% 使用</span>
                <h1 className="text-5xl font-bold leading-tight text-[#6D4C41]">咬下一口雲朵般的<br/><span className="text-[#FFB7B2]">綿密與幸福</span></h1>
                <p className="text-sm text-[#6D4C41]/80 leading-relaxed">「晴空生乳甜甜圈」選用頂級北海道十勝鮮乳，口感細緻、輕盈，帶給您如同漫步雲端的日系甜蜜滋味。</p>
                <div className="pt-4 flex space-x-4">
                  <button onClick={() => setCurrentTab("products")} className="px-8 py-3.5 bg-[#FFB7B2] text-white font-bold rounded-2xl hover:shadow-lg transition-all">探索極致美味</button>
                  <button onClick={() => setCurrentTab("lab")} className="px-8 py-3.5 bg-white border border-[#FFF0F0] text-[#6D4C41] font-bold rounded-2xl hover:bg-gray-50 transition-all">客製自調甜甜圈</button>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-80 h-80 rounded-full bg-gradient-to-tr from-[#FFB7B2]/30 to-[#FFDAC1]/30 flex items-center justify-center text-[180px] select-none animate-bounce">🍩</div>
              </div>
            </div>
          </section>
        )}

        {currentTab === "products" && (
          <section className="py-16 max-w-7xl mx-auto px-4 space-y-12">
            <div className="text-center space-y-2">
              <h2 class="text-3xl font-bold text-[#6D4C41]">尋找您的本命生乳口味</h2>
              <p className="text-xs text-[#6D4C41]/70">每日新鮮烘焙，限量供應</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {products.map(p => (
                <div key={p.id} className="bg-white rounded-3xl border border-[#FFF0F0] p-6 flex flex-col justify-between hover:shadow-lg transition-all">
                  <div className="h-40 bg-[#FFFDF6] rounded-2xl flex items-center justify-center text-6xl">🍩</div>
                  <div className="space-y-2 mt-4">
                    <h3 className="font-bold text-[#6D4C41]">{p.name}</h3>
                    <p className="text-xs text-[#6D4C41]/60 leading-relaxed">{p.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-4">
                    <span className="font-bold text-[#6D4C41]">NT$ {p.price}</span>
                    <button onClick={() => addToCart(p)} className="px-3 py-1.5 bg-[#FFF0F0] text-[#6D4C41] hover:bg-[#FFB7B2] hover:text-white rounded-xl text-xs font-bold transition-all">加到購物車</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {currentTab === "lab" && (
          <section className="py-16 max-w-5xl mx-auto px-4 space-y-12">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-[#6D4C41]">專屬甜甜圈研發室</h2>
              <p className="text-xs text-[#6D4C41]/70">自由調整搭配，尋找最完美的組合！</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white border border-[#FFF0F0] p-10 rounded-3xl items-center shadow-sm">
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="w-64 h-64 rounded-full bg-[#FFFDF6] border border-dashed border-[#FFB7B2] flex items-center justify-center text-8xl">🍩</div>
                <div className="text-center font-bold text-[#6D4C41]">客製配方即時估價：NT$ {60 + labOptions.creamPrice + (labOptions.sprinkle !== "none" ? 5 : 0) + (labOptions.drizzle ? 10 : 0)}</div>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-[#6D4C41]/80 mb-2">1. 選擇甜甜圈基底</label>
                  <select onChange={(e) => setLabOptions({...labOptions, baseName: e.target.value})} className="w-full p-3 bg-[#FFFDF6] border border-gray-200 rounded-xl">
                    <option value="原味小麥">原味小麥</option>
                    <option value="靜岡抹茶">宇治抹茶</option>
                    <option value="苦甜巧克力">香濃可可</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6D4C41]/80 mb-2">2. 選擇生乳內餡</label>
                  <select onChange={(e) => {
                    const price = e.target.value === "原味" ? 0 : 10;
                    setLabOptions({...labOptions, creamName: e.target.value, creamPrice: price});
                  }} className="w-full p-3 bg-[#FFFDF6] border border-gray-200 rounded-xl">
                    <option value="原味">北海道原味生乳 (+NT$0)</option>
                    <option value="草莓">初戀草莓生乳 (+NT$10)</option>
                    <option value="抹茶">靜岡抹茶生乳 (+NT$10)</option>
                  </select>
                </div>
                <button onClick={() => { addLabToCart(); setCurrentTab("cta"); }} className="w-full py-3 bg-[#FFB7B2] text-white font-bold rounded-xl shadow-md">客製完成，放入購物籃</button>
              </div>
            </div>
          </section>
        )}

        {currentTab === "cta" && (
          <section className="py-16 max-w-4xl mx-auto px-4 space-y-12">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-[#6D4C41]">開啟您的預定行程</h2>
              <p className="text-xs text-[#6D4C41]/70">請輸入取件資料</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setIsOrderModalOpen(true); }} className="bg-white border border-[#FFF0F0] p-10 rounded-3xl space-y-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#6D4C41]/80 mb-1">姓名 *</label>
                  <input type="text" required onChange={(e) => setOrderForm({...orderForm, name: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl bg-[#FFFDF6]" placeholder="例如：林小晴"/>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6D4C41]/80 mb-1">聯絡電話 *</label>
                  <input type="tel" required onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl bg-[#FFFDF6]" placeholder="例如：0912-345678"/>
                </div>
              </div>
              <button type="submit" className="w-full py-4 bg-[#FFB7B2] text-white font-bold rounded-2xl shadow-md">確認發送甜甜圈預訂單</button>
            </form>
          </section>
        )}
      </main>

      {/* 底部頁尾 */}
      <footer className="bg-[#6D4C41] text-white/80 py-10 text-center text-xs">
        <p>© 2026 Haru Donut 晴空生乳甜甜圈. All rights reserved.</p>
      </footer>
    </div>
  );
}