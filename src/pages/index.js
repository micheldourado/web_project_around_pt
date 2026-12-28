import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import Section from "../components/Section.js";
import UserInfo from "../components/UserInfo.js";
import PopupWithImage from "../components/PopupWithImage.js";
import PopupWithForm from "../components/PopupWithForm.js";
import PopupWithConfirmation from "../components/PopupWithConfirmation.js";
import Api from "../components/Api.js";

const api = new Api({
  baseUrl: "https://around-api.pt-br.tripleten-services.com/v1",
  headers: {
    authorization: "5e9f879f-7cfe-41ef-a4f9-78c2ff7d8054",
    "Content-Type": "application/json"
  }
});

let userId;

api.getAppInfo()
  .then(([user, cards])=>{
    userId = user.id;
    userInfo.setUserInfo({
      name: user.name,
      description: user.about,
      avatar: user.avatar
    });
    cardsList.renderItems(cards);
  })
  .catch((error) => console.log(error));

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
const editAvatarForm = document.getElementById("edit-avatar-form");

const newCardBtn = document.querySelector(".profile__add-button");
const newCardForm = document.getElementById("new-card-form");

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  descriptionSelector: ".profile__description",
  avatarSelector: ".profile__image"
});

const cardsList = new Section({
  items: [],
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
  renderLoading(true, "#edit-popup");
  api.editUserInfo({
    name: formData.name,
    about: formData.description,
  })
    .then((userData) => {
      userInfo.setUserInfo({
      name: userData.name,
      description: userData.about,
      });
      editProfilePopup.close();    
    })
    .catch((error) => console.log(error))
    .finally(() => {
      renderLoading(false, "#edit-popup");
    });
});

editProfilePopup.setEventListeners();

const editAvatarPopup = new PopupWithForm("#avatar-popup", (formData) =>{
  renderLoading(true, "#avatar-popup");
  api.editAvatar({avatar: formData.avatar})
    .then((userData) => {
      userInfo.setUserInfo({
        avatar: userData.avatar
      });
      editAvatarPopup.close();
    })
    .catch((error) => console.log(error))
    .finally(() => {
      renderLoading(false, "#avatar-popup");
    });
});

editAvatarPopup.setEventListeners();

function createCard(item) {
  const card = new Card(item, "#card-template", (cardData) => {
    imagePopup.open(cardData);
  },
    () => {
      deleteCardPopup.open();
      deleteCardPopup.setSubmitAction(() => {
        renderLoading(true, "#delete-popup", "Sim", "Excluindo...");
        api.deleteCard(item._id)
          .then(() => {
            card.deleteCard();
            deleteCardPopup.close();
          })
          .catch((error) => console.log(error))
          .finally(() => {
            renderLoading(false, "#delete-popup", "Sim");
          });
      });
    },
    () => {
      if (card.isLiked()){
        api.disLikeCard(item._id)
          .then((updateCard) => {
            card.setLikeState(updateCard.isLiked);
          })
          .catch((error) => console.log(error));
      } else {
        api.likeCard(item._id)
          .then((updateCard) => {
            card.setLikeState(updateCard.isLiked);
          })
          .catch((error) => console.log(error));
      }
    }
);
  return card.getCardElement();
}

const newCardPopup = new PopupWithForm("#new-card-popup", (formData) => {
    renderLoading(true, "#new-card-popup", "Criar", "Criando...");
    api.setNewCard({
      name: formData["place-name"],
      link: formData.link
    })
      .then((cardData) => {
        const newCardElement = createCard(cardData);
        cardsList.addItem(newCardElement, true); // prepend = true
         newCardPopup.close();
      })
      .catch((error) => console.log(error))
      .finally(() => {
        renderLoading(false, "#new-card-popup", "Criar");
      });

});

newCardPopup.setEventListeners();

const profileValidator = new FormValidator(config, editProfileForm);
const newCardValidator = new FormValidator(config, newCardForm);
const editAvatarValidator = new FormValidator(config, editAvatarForm);
profileValidator.setEventListeners();
newCardValidator.setEventListeners();
editAvatarValidator.setEventListeners();

const deleteCardPopup = new PopupWithConfirmation("#delete-popup");
deleteCardPopup.setEventListeners();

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

const avatarEditButton = document.querySelector(".profile__avatar-edit-button");

avatarEditButton.addEventListener("click", () => {
  editAvatarValidator.resetValidation();
  editAvatarPopup.open();
});

function renderLoading(isLoading, popupSelector, defaultText = "Salvar", loadingText = "Salvando...") {
  const submitButton = document.querySelector(`${popupSelector} .popup__button`);
  if (submitButton) {
    submitButton.textContent = isLoading ? loadingText : defaultText;
  }
}
