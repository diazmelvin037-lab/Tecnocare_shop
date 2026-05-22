export default function TecnoCareShop() {
  const whatsappNumber = '584242744897';

  const sendOrderToWhatsApp = () => {
    const message = `🛒 NUEVO PEDIDO - TECNO CARE SHOP\n\n📦 Productos:\n• Smartwatch Ultra\n• Audífonos Bluetooth\n\n💳 Método de pago: Pago Móvil Bs\n🚚 Delivery: Sí\n📍 Dirección: Caracas\n\n✨ Tecnología y estilo en un solo lugar`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#08142c] via-[#0b1f45] to-black text-white font-sans">
      {/* HEADER */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-pink-500/30">
        <div className="flex items-center gap-4">
          <img
            src="https://placehold.co/100x100/png"
            alt="Tecno Care Shop"
            className="w-16 h-16 rounded-full border-2 border-pink-500"
          />
          <div>
            <h1 className="text-2xl font-bold text-pink-400">TECNO CARE SHOP</h1>
            <p className="text-sm text-gray-300">Tecnología y estilo en un solo lugar</p>
          </div>
        </div>

        <div className="flex gap-4 text-sm">
          <a href="https://www.instagram.com/tecno_care_shop" target="_blank" className="hover:text-pink-400">Instagram</a>
          <a href="https://www.tiktok.com/@servicios_digitalesz01" target="_blank" className="hover:text-pink-400">TikTok</a>
          <a href="https://t.me/Melvin_1306" target="_blank" className="hover:text-pink-400">Telegram</a>
          <a href="https://wa.me/584242744897" target="_blank" className="hover:text-pink-400">WhatsApp</a>
        </div>
      </header>

      {/* HERO */}
      <section className="grid md:grid-cols-2 gap-8 items-center px-8 py-20">
        <div>
          <h2 className="text-5xl font-extrabold leading-tight">
            Belleza, Tecnología y Estilo en un solo lugar
          </h2>
          <p className="mt-6 text-lg text-gray-300">
            Descubre productos modernos, accesorios, cosméticos, gadgets y mucho más.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={sendOrderToWhatsApp}
              className="bg-pink-600 hover:bg-pink-500 px-6 py-3 rounded-2xl font-semibold shadow-lg"
            >
              Comprar Ahora
            </button>

            <a
              href="#catalogo"
              className="border border-blue-500 px-6 py-3 rounded-2xl hover:bg-blue-600/20"
            >
              Ver Catálogo
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="https://placehold.co/600x500/png"
            alt="Promoción"
            className="rounded-3xl shadow-2xl border border-pink-500/20"
          />
        </div>
      </section>

      {/* PROMOCIONES */}
      <section className="px-8 py-12">
        <h3 className="text-3xl font-bold mb-8 text-pink-400">🔥 Promociones Especiales</h3>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            'Audífonos Bluetooth',
            'Smartwatch Ultra',
            'Kit Cosmético Premium',
          ].map((product, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 hover:border-pink-500 transition"
            >
              <img
                src="https://placehold.co/400x300/png"
                alt={product}
                className="rounded-2xl mb-4"
              />

              <h4 className="text-xl font-semibold">{product}</h4>
              <p className="text-gray-400 mt-2">Disponible</p>
              <p className="text-pink-400 text-2xl font-bold mt-3">$25</p>

              <button
                onClick={sendOrderToWhatsApp}
                className="mt-5 w-full bg-blue-700 hover:bg-blue-600 py-3 rounded-xl"
              >
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* DELIVERY */}
      <section className="px-8 py-16 bg-black/30">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-pink-400">🚚 Delivery Inteligente</h3>

          <p className="mt-4 text-gray-300 text-lg">
            Solicita delivery con dirección escrita o ubicación GPS.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <h4 className="text-xl font-semibold mb-4">Métodos de Pago</h4>
              <ul className="space-y-2 text-gray-300">
                <li>💵 Divisas $</li>
                <li>💴 Efectivo Bs</li>
                <li>📲 Pago Móvil Bs</li>
              </ul>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <h4 className="text-xl font-semibold mb-4">Sistema Delivery</h4>
              <ul className="space-y-2 text-gray-300">
                <li>📍 Dirección personalizada</li>
                <li>📌 Ubicación GPS</li>
                <li>🚚 Costo según zona</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ANALÍTICAS */}
      <section className="px-8 py-16">
        <h3 className="text-3xl font-bold text-pink-400 mb-10 text-center">
          📊 Panel de Ventas y Comisiones
        </h3>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            ['Ventas Semanales', '$450'],
            ['Pedidos', '38'],
            ['Comisiones', '$85'],
            ['Productos Vendidos', '102'],
          ].map(([title, value], index) => (
            <div
              key={index}
              className="bg-white/5 rounded-3xl p-6 border border-white/10 text-center"
            >
              <h4 className="text-gray-400">{title}</h4>
              <p className="text-3xl font-bold text-blue-400 mt-3">{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-400">
        <h4 className="text-2xl font-bold text-pink-400">TECNO CARE SHOP</h4>
        <p className="mt-3">Tecnología y estilo en un solo lugar</p>

        <div className="flex justify-center gap-6 mt-6">
          <a href="https://www.instagram.com/tecno_care_shop" target="_blank">Instagram</a>
          <a href="https://www.instagram.com/daniel_ccs.01" target="_blank">Daniel CCS</a>
          <a href="https://www.tiktok.com/@servicios_digitalesz01" target="_blank">TikTok</a>
          <a href="https://t.me/Melvin_1306" target="_blank">Telegram</a>
        </div>

        <a
          href="https://wa.me/584242744897"
          target="_blank"
          className="inline-block mt-8 bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded-2xl"
        >
          Contactar por WhatsApp
        </a>
      </footer>
    </div>
  );
}
