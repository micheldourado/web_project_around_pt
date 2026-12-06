import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import Section from "../components/Section.js";
import UserInfo from "../components/UserInfo.js";
import PopupWithImage from "../components/PopupWithImage.js";
import PopupWithForm from "../components/PopupWithForm.js";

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

const cardsContainer = ".cards__list";

const editProfileBtn = document.querySelector(".profile__edit-button");
const editProfileForm = document.getElementById("edit-profile-form");
const inputName = editProfileForm.querySelector(".popup__input_type_name");
const inputDescription = editProfileForm.querySelector(
  ".popup__input_type_description",
);

const newCardBtn = document.querySelector(".profile__add-button");
const newCardForm = document.getElementById("new-card-form");

function createCard(item) {
  const card = new Card(item, "#card-template", (cardData) => {
    imagePopup.open(cardData);
  });
  return card.getCardElement();
}

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  descriptionSelector: ".profile__description"
});

const cardsList = new Section({
  items: initialCards,
  renderer: (item) => {
    const cardElement = createCard(item);
    cardsList.addItem(cardElement);
  },
},
  cardsContainer
);

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

const editProfilePopup = new PopupWithForm("#edit-popup", (formData) => {
  userInfo.setUserInfo({
    name: formData.name,
    description: formData.description,
  });
  editProfilePopup.close();
});
editProfilePopup.setEventListeners();

const newCardPopup = new PopupWithForm("#new-card-popup", (formData) => {
  const newCardElement = createCard({
    name: formData["place-name"],
    link: formData.link,
  });
  cardsList.addItem(newCardElement, true); // prepend = true
  newCardPopup.close();
});
newCardPopup.setEventListeners();

const profileValidator = new FormValidator(config, editProfileForm);
const newCardValidator = new FormValidator(config, newCardForm);
profileValidator.setEventListeners();
newCardValidator.setEventListeners();

cardsList.renderItems();

editProfileBtn.addEventListener("click", () => {
  const currentUserInfo = userInfo.getUserInfo();
  inputName.value = currentUserInfo.name;
  inputDescription.value = currentUserInfo.description;
  profileValidator.resetValidation();
  editProfilePopup.open();
});

newCardBtn.addEventListener("click", () => {
  newCardValidator.resetValidation();
  newCardPopup.open();
});
