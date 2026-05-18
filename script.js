X|const officialSites = [
  {
    name: "Soriana",
    url: "https://www.soriana.com",
    icon: "🛒"
  },
  {
    name: "Liverpool",
    url: "https://www.liverpool.com.mx/tienda/home",
    icon: "🏬"
  },
  {
    name: "Bodega Aurrera",
    url: "https://www.bodegaaurrera.com.mx/inicio",
    icon: "🧃"
  },
  {
    name: "Coppel",
    url: "https://www.coppel.com/nintendo-switch",
    icon: "🎮"
  }
];

function verifyLink() {
  const inputLink = document.getElementById("inputLink").value.trim();
  const resultElement = document.getElementById("result");
  const suggestions = document.getElementById("suggestions");
  const suggestionLinks = document.getElementById("suggestionLinks");

  suggestions.style.display = "none";
  suggestionLinks.innerHTML = "";

  try {
    const inputURL = new URL(inputLink);
    let isValid = false;

    for (const site of officialSites) {
      const officialURL = new URL(site.url);
      if (
        inputURL.hostname === officialURL.hostname ||
        inputURL.hostname.endsWith("." + officialURL.hostname)
      ) {
        isValid = true;
        break;
      }
    }

    if (isValid) {
      resultElement.textContent = "✅ El dominio del enlace es válido.";
      resultElement.style.color = "green";
    } else {
      resultElement.textContent = "❌ El dominio del enlace no es válido.";
      resultElement.style.color = "red";
      suggestions.style.display = "block";

      for (const site of officialSites) {
        const item = document.createElement("div");
        item.className = "suggestion-item";

        const label = document.createElement("span");
        label.textContent = `${site.icon} ${site.name}`;

        const link = document.createElement("a");
        link.href = site.url;
        link.target = "_blank";
        link.textContent = "Visitar";

        item.appendChild(label);
        item.appendChild(link);
        suggestionLinks.appendChild(item);
      }
    }

  } catch (e) {
    resultElement.textContent = "⚠️ Por favor, ingresa una URL válida.";
    resultElement.style.color = "orange";
  }
}

function clearLink() {
  document.getElementById("inputLink").value = "";
  document.getElementById("result").textContent = "";
  document.getElementById("suggestions").style.display = "none";
}
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.querySelector("#modal-alert");
  const btnMostrar = document.querySelector("#alerta");
  const btnCerrar = document.querySelector(".fechar");

  if (btnMostrar) {
    btnMostrar.addEventListener("click", () => {
      modal.classList.add("mostrar");  // Muestra el modal
    });
  }

  if (btnCerrar) {
    btnCerrar.addEventListener("click", () => {
      modal.classList.remove("mostrar");  // Oculta el modal
    });
  }
});