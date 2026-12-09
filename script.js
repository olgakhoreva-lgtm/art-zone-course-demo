// Все данные вымышленные — их можно менять здесь.
const PACKS = {
  light:    { price: "от €150", items: ["1 съёмочный день", "Ролик до 60 секунд", "Базовый монтаж"] },
  standard: { price: "от €300", items: ["1 съёмочный день", "Ролик до 2 минут", "Монтаж и цветокоррекция", "Субтитры"] },
  pro:      { price: "от €550", items: ["2 съёмочных дня", "Ролик до 3 минут", "Сценарий и цветокоррекция", "Субтитры и озвучка"] },
};

const list = document.getElementById("card-list");
const price = document.getElementById("card-price");
const dialog = document.getElementById("card-dialog");

function render(key) {
  const pack = PACKS[key];
  list.replaceChildren(...pack.items.map((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    return li;
  }));
  price.textContent = pack.price;
}

document.querySelectorAll('input[name="pack"]').forEach((input) =>
  input.addEventListener("change", () => render(input.value)));
document.getElementById("card-btn").addEventListener("click", () => dialog.showModal());
document.getElementById("dialog-close").addEventListener("click", () => dialog.close());

render("light");
