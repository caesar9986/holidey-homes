// search DOM elements for model style function
const modeleConrad = document.querySelector(".conrad-model");
const modeleConradPlus = document.querySelector(".conrad-plus-model");
const modeleWestinA = document.querySelector(".westin-a-model");
const modeleWestinB = document.querySelector(".westin-b-model");
const modeleMiniWindsor = document.querySelector(".mini-windsor-model");
const modeleWindsorA = document.querySelector(".windsor-a-model");
const modeleWindsorB = document.querySelector(".windsor-b-model");
const modeleWindsorC = document.querySelector(".windsor-c-model");
const modeleHamptonA = document.querySelector(".hampton-a-model");
const modeleHamptonB = document.querySelector(".hampton-b-model");
const modeleHamptonC = document.querySelector(".hampton-c-model");

const modal = document.querySelector(".modal") as HTMLElement | null;
const modalImgBasic = document.querySelector(".modal-img-basic") as HTMLImageElement | null;
const modalImgAdditionalOne = document.querySelector(".modal-img-additional-one") as HTMLImageElement | null;
const modalImgAdditionalTwo = document.querySelector(".modal-img-additional-two") as HTMLImageElement | null;
const caption = document.querySelector(".caption");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const earlyBtn = document.querySelector(".early");

const modeleItems = document.querySelectorAll(".modele-item");
let currentIndex = -1; // -1 = ничего не выбрано

function openModal(index: number) {
  if (!modal) return;
  currentIndex = index;
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
  updateModalContent();
}

function closeModal() {
  if (!modal) return;
  modal.style.display = "none";
  document.body.style.overflow = "";
  currentIndex = -1;
}

function updateModalContent() {
  if (currentIndex < 0 || currentIndex >= modeleItems.length) return;

  const item = modeleItems[currentIndex];
  const image = item.querySelector("img") as HTMLImageElement | null;
  const descriptionBlock = item.querySelector(".modele-description") as HTMLElement | null;

  if (image && modalImgBasic && modalImgAdditionalOne && modalImgAdditionalTwo && caption) {
    modalImgBasic.src = image.src;
    modalImgAdditionalOne.src = image.getAttribute("data-additional-one") || "";
    modalImgAdditionalTwo.src = image.getAttribute("data-additional-two") || "";
    caption.innerHTML = descriptionBlock ? descriptionBlock.innerHTML : "";
  }
}

// обработчики для моделей
modeleItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    openModal(index);
  });
});

// закрытие окна
if (closeBtn) {
  closeBtn.addEventListener("click", closeModal);
}

// кнопка "следующая" (циклично)
if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % modeleItems.length;
    updateModalContent();
  });
}

// кнопка "предыдущая" (циклично)
if (earlyBtn) {
  earlyBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + modeleItems.length) % modeleItems.length;
    updateModalContent();
  });
}

// model style function
function buttonStyle(model: Element, modelTitle: string) {
  model.addEventListener("mouseenter", function () {
    const createModelTitle = document.createElement("h4");
    createModelTitle.innerText = modelTitle;

    const modelInfo = model.querySelector(".modele-info");
    if (modelInfo) {
      modelInfo.append(createModelTitle);
    }

    model.addEventListener("mouseleave", function () {
      createModelTitle.remove();
    });
  });
}

if (modeleConrad) {
  buttonStyle(modeleConrad, "CONRAD");
}

if (modeleConradPlus) {
  buttonStyle(modeleConradPlus, "CONRAD PLUS");
}

if (modeleWestinA) {
  buttonStyle(modeleWestinA, "WESTIN A");
}

if (modeleWestinB) {
  buttonStyle(modeleWestinB, "WESTIN B");
}

if (modeleMiniWindsor) {
  buttonStyle(modeleMiniWindsor, "MINI WINDSOR");
}

if (modeleWindsorA) {
  buttonStyle(modeleWindsorA, "WINDSOR A");
}

if (modeleWindsorB) {
  buttonStyle(modeleWindsorB, "WINDSOR B");
}

if (modeleWindsorC) {
  buttonStyle(modeleWindsorC, "WINDSOR C");
}

if (modeleHamptonA) {
  buttonStyle(modeleHamptonA, "HAMPTON A");
}

if (modeleHamptonB) {
  buttonStyle(modeleHamptonB, "HAMPTON B");
}

if (modeleHamptonC) {
  buttonStyle(modeleHamptonC, "HAMPTON C");
}

type DataFormInfo = {
  name: string,
  email: string,
  phone: string,
  notification?: string
};

document.addEventListener("DOMContentLoaded", () => {
  const dataForm = document.querySelector(".contact-form-box");
  const formInputName = document.querySelector(".input-name") as HTMLInputElement;
  const formInputEmail = document.querySelector(".input-email") as HTMLInputElement;
  const formInputTel = document.querySelector(".input-tel") as HTMLInputElement;
  const formTextarea = document.querySelector(".textarea") as HTMLTextAreaElement;
  const resultBox = document.getElementById("form-result") as HTMLDivElement | null;

  dataForm?.addEventListener("submit", function(submitEvent) {
    submitEvent.preventDefault();
    const dataFormInfo: DataFormInfo = {
      name: formInputName.value,
      email: formInputEmail.value,
      phone: formInputTel.value,
      notification: formTextarea.value
    };
    console.log(dataFormInfo);

    if (resultBox) {
      resultBox.innerHTML = `
        <h3>📩 Отправленные данные:</h3>
        <p><strong>Imię:</strong> ${dataFormInfo.name}</p>
        <p><strong>Email:</strong> ${dataFormInfo.email}</p>
        <p><strong>Telefon:</strong> ${dataFormInfo.phone}</p>
        <p><strong>Wiadomość:</strong> ${dataFormInfo.notification}</p>
      `;
    }
  });
});