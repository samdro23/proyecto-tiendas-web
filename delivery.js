// =============================================
//  DELIVERY - Kiosco El Panchito
// =============================================

// El mínimo para delivery. Si algún día cambia, se toca SOLO acá.
const MINIMO_DELIVERY = 20000;

// ¿Eligieron delivery? Devuelve true o false.
function esDelivery() {
  const elegido = document.querySelector('input[name="tipoEntrega"]:checked');
  return elegido !== null && elegido.value === "delivery";
}

// Lee el total que ya calcula kiosco.js (lo saca del número del footer).
function totalActual() {
  const texto = document.getElementById("total-pedido").textContent;
  // Le sacamos puntos de miles por si el número viene como "20.000"
  return Number(texto.replace(/\./g, "").replace(",", ".")) || 0;
}

// Muestra el cartelito de "te faltan $X" cuando eligen delivery.
function actualizarAvisoDelivery() {
  const aviso = document.getElementById("aviso-minimo");
  const total = totalActual();

  if (!esDelivery()) {
    aviso.textContent = "";
    return;
  }

  if (total < MINIMO_DELIVERY) {
    const falta = MINIMO_DELIVERY - total;
    aviso.textContent =
      "Te faltan $" +
      falta.toLocaleString("es-AR") +
      " para llegar al mínimo del delivery.";
    aviso.className = "aviso-falta";
  } else {
    aviso.textContent = "✅ ¡Llegaste al mínimo! Te lo llevamos.";
    aviso.className = "aviso-ok";
  }
}

// Revisa que esté todo bien antes de mandar el pedido.
// Si hay un problema, devuelve el mensaje de error. Si está todo ok, devuelve null.
function validarEntrega() {
  const nombre = document.getElementById("nombreCliente").value.trim();
  if (nombre === "") {
    return "Poné tu nombre así sabemos de quién es el pedido.";
  }

  if (esDelivery()) {
    if (totalActual() < MINIMO_DELIVERY) {
      return (
        "El delivery es a partir de $" +
        MINIMO_DELIVERY.toLocaleString("es-AR") +
        "."
      );
    }
    const direccion = document.getElementById("direccion").value.trim();
    if (direccion === "") {
      return "Poné la dirección para el delivery.";
    }
  }

  return null; // todo bien
}

// Arma el pedacito de texto de la entrega para sumar al mensaje de WhatsApp.
// kiosco.js lo tiene que llamar cuando arma el mensaje (ver explicación).
function textoEntrega() {
  if (!esDelivery()) {
    return "\n🏪 *Retira en el local*";
  }

  const direccion = document.getElementById("direccion").value.trim();
  const referencia = document.getElementById("referencia").value.trim();
  const pago = document.getElementById("formaPago").value;

  let texto = "\n🛵 *DELIVERY*";
  texto += "\n📍 Dirección: " + direccion;
  if (referencia !== "") {
    texto += "\n🏠 Referencia: " + referencia;
  }
  texto += "\n💵 Paga con: " + pago;
  return texto;
}

// Esto arranca cuando la página ya está armada.
document.addEventListener("DOMContentLoaded", () => {
  const camposDelivery = document.getElementById("campos-delivery");

  // Cuando tocan "Retiro" o "Delivery", mostramos u ocultamos los datos de envío.
  document.querySelectorAll('input[name="tipoEntrega"]').forEach((opcion) => {
    opcion.addEventListener("change", () => {
      camposDelivery.hidden = !esDelivery();
      actualizarAvisoDelivery();
    });
  });

  // Cada vez que cambia el total (porque agregaron o sacaron algo),
  // actualizamos el aviso. Es como un juez de línea mirando el marcador.
  const total = document.getElementById("total-pedido");
  new MutationObserver(actualizarAvisoDelivery).observe(total, {
    childList: true,
    characterData: true,
    subtree: true,
  });

  // El "arquero": antes de que kiosco.js mande el WhatsApp, revisamos.
  // Si falta algo, frenamos la jugada y avisamos.
  document.addEventListener(
    "click",
    (evento) => {
      if (!evento.target.closest("#btn-whatsapp")) return;

      const error = validarEntrega();
      if (error !== null) {
        evento.preventDefault();
        evento.stopPropagation();
        alert(error);
      }
    },
    true, // "true" = este revisa ANTES que nadie
  );
});
