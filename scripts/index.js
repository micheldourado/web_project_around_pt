import Card from "./Card.js";
import FormValidator from "./FormValidator.js";
import {openModal, closeModal} from "./utils.js";

const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const config = {
    inputElement: ".popup__input",
    submitButtonSelector: ".popup__button",
    errorClass: "popup__input_type_error",
    errorActive: "popup__error_visible"

}

// elementos de perfil e edição
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const editProfileBtn = document.querySelector(".profile__edit-button");
const editModal = document.querySelector("#edit-popup");
const editProfileCloseBtn = editModal.querySelector(".popup__close");
const editProfileForm = document.getElementById("edit-profile-form");
const inputName = editModal.querySelector(".popup__input_type_name");
const inputDescription = editModal.querySelector(
  ".popup__input_type_description",
);

// elementos de cards e criação
const cardsContainer = document.querySelector(".cards__list");
const newCardBtn = document.querySelector(".profile__add-button");
const newCardModal = document.querySelector("#new-card-popup");
const newCardCloseBtn = newCardModal.querySelector(".popup__close");
const newCardForm = document.getElementById("new-card-form");
const cardInputTitle = newCardModal.querySelector(
  ".popup__input_type_card-name",
);
const cardInputLink = newCardModal.querySelector(".popup__input_type_url");

// Modal de visualização de imagem
const imageModal = document.querySelector("#image-popup");
const imagePopupClose = imageModal.querySelector(".popup__close");

// Validação de formulários
const profileValidator = new FormValidator(config, editProfileForm);
const newCardValidator = new FormValidator(config, newCardForm);
profileValidator.setEventListeners();
newCardValidator.setEventListeners();


function fillProfileForm() {
  inputName.value = profileTitle.textContent;
  inputDescription.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  profileValidator.resetValidation();
  openModal(editModal);
}

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  profileTitle.textContent = inputName.value;
  profileDescription.textContent = inputDescription.value;

  closeModal(editModal);
}

function handleOpenNewCardModal() {
  newCardForm.reset();
  newCardValidator.resetValidation();
  openModal(newCardModal);
}

function renderCard(item, container, prepend = false) {
  
  const card = new Card(item, "#card-template");
  const cardElement =  card.getCardElement();
  if (!prepend) {
    container.append(cardElement);
  } else {
    container.prepend(cardElement);
  }
}

function handleCardFormSubmit(evt) {
  evt.preventDefault();

  const item = {
    name: cardInputTitle.value, 
    link: cardInputLink.value
  };

  renderCard(item, cardsContainer, true);

  closeModal(newCardModal);
  newCardForm.reset();
}

editProfileBtn.addEventListener("click", handleOpenEditModal);
editProfileCloseBtn.addEventListener("click", ()=>closeModal(editModal));
editProfileForm.addEventListener("submit", handleProfileFormSubmit);

newCardBtn.addEventListener("click", handleOpenNewCardModal);
newCardCloseBtn.addEventListener("click", () => closeModal(newCardModal));
newCardForm.addEventListener("submit", handleCardFormSubmit);

imagePopupClose.addEventListener("click", () => closeModal(imageModal));

/* Exibe cartões*/

initialCards.forEach((item) => {
  renderCard(item, cardsContainer);
});





