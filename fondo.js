/* Fondo de datos que caen, muy tenue (igual que en el panel de Jarvis). */
(function () {
  var lienzo = document.getElementById("fondo");
  if (!lienzo || !lienzo.getContext || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var c = lienzo.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1), ancho, alto, columnas = [], ultimo = 0;
  function medir() {
    ancho = lienzo.width = innerWidth * dpr; alto = lienzo.height = innerHeight * dpr;
    var sep = 34 * dpr; columnas = [];
    for (var i = 0; i < Math.ceil(ancho / sep); i++)
      columnas.push({ x: i * sep + Math.random() * 10, y: Math.random() * alto, v: (.15 + Math.random() * .45) * dpr, a: Math.random() < .35 ? .9 : .35 });
    c.font = 11 * dpr + "px monospace";
  }
  function pintar(t) {
    if (t - ultimo > 50 && !document.hidden) {
      ultimo = t; c.clearRect(0, 0, ancho, alto);
      columnas.forEach(function (col) {
        col.y += col.v * 3; if (col.y > alto + 200) col.y = -200;
        for (var k = 0; k < 6; k++) {
          c.fillStyle = "rgba(92, 211, 242, " + (col.a * (1 - k / 6) * .2).toFixed(3) + ")";
          c.fillText(String(Math.floor(col.x * 7 + k * 13 + col.y / 40) % 10), col.x, col.y - k * 16 * dpr);
        }
      });
    }
    requestAnimationFrame(pintar);
  }
  medir(); addEventListener("resize", medir); requestAnimationFrame(pintar);
})();
