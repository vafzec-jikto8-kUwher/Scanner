export default {
  async fetch(request, env) {
    const lineas = [];

    // Prueba 1: Binance
    try {
      const r = await fetch("https://data-api.binance.vision/api/v3/ticker/price?symbol=BTCUSDT");
      const d = await r.json();
      lineas.push(d.price ? "Binance OK: BTC " + d.price : "Binance ERROR: " + r.status);
    } catch (e) {
      lineas.push("Binance ERROR de conexión");
    }

    // Prueba 2: Telegram
    try {
      const api = "https://api.telegram.org/bot" + env.TOKEN;
      const u = await (await fetch(api + "/getUpdates")).json();
      const msg = u.ok && u.result.reverse().find(x => x.message);
      if (!u.ok) {
        lineas.push("Telegram ERROR: " + u.description);
      } else if (!msg) {
        lineas.push("Telegram: escribe 'hola' a tu bot y recarga esta página");
      } else {
        const r = await (await fetch(api + "/sendMessage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: msg.message.chat.id, text: "Mi Scanner conectado" })
        })).json();
        lineas.push(r.ok ? "Telegram OK: mensaje enviado" : "Telegram ERROR: " + r.description);
      }
    } catch (e) {
      lineas.push("Telegram ERROR de conexión");
    }

    return new Response(lineas.join("\n"), {
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
};
