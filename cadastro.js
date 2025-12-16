const WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwrKPIfJajgFRQMj_ysTAC3bNZYC31YEXTSRmwHilFh1_rO51mrzI5bzhhTaHB9hSGLpQ/exec";

const form = document.getElementById("cadastroForm");
const iboRadios = document.querySelectorAll('input[name="ibo"]');
const pos = document.getElementById("checksPositivo"); // IRE
const neg = document.getElementById("checksNegativo"); // IBI

function clearGroup(selector) {
  document.querySelectorAll(selector).forEach((cb) => (cb.checked = false));
}

function updateIboUI() {
  const selected = document.querySelector('input[name="ibo"]:checked')?.value;

  if (selected === "IRE") {
    pos.classList.remove("hidden");
    neg.classList.add("hidden");
    clearGroup('input[name="IBI[]"]');
  } else if (selected === "IBI") {
    neg.classList.remove("hidden");
    pos.classList.add("hidden");
    clearGroup('input[name="IRE[]"]');
  } else {
    pos.classList.add("hidden");
    neg.classList.add("hidden");
  }
}

iboRadios.forEach((r) => r.addEventListener("change", updateIboUI));
updateIboUI();

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const iya = document.getElementById("iya").value.trim();
  const odu = document.getElementById("odu").value.trim();
  const ebo = document.getElementById("ebo").value.trim();
  const valor = document.getElementById("valor").value;

  const ibo = document.querySelector('input[name="ibo"]:checked')?.value || "";

  const opcoes =
    ibo === "IRE"
      ? Array.from(document.querySelectorAll('input[name="IRE[]"]:checked')).map((x) => x.value)
      : Array.from(document.querySelectorAll('input[name="IBI[]"]:checked')).map((x) => x.value);

  const iboFinal = opcoes.length ? `${ibo} - ${opcoes.join(", ")}` : ibo;

  const payload = { nome, iya, odu, ibo: iboFinal, ebo, valor };

  try {
    await fetch(WEB_APP_URL, {
      method: "POST",
      // mode no-cors impede ler resposta, mas envia
      mode: "no-cors",
      body: JSON.stringify(payload),
    });

    alert("Enviado para a planilha!");
    form.reset();
    updateIboUI();
  } catch (err) {
    console.error(err);
    alert("Erro ao enviar. Abra o Console (F12).");
  }
});
