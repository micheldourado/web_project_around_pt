import {openModal} from "./utils.js";

export default class Card{

    constructor(data, cardSelector){
        this._cardSelector = cardSelector;
        this._imageTitle = data.name;
        this._imageLink = data.link;
    }

    _getTemplate() {
        const cardElement = document
        .querySelector(this._cardSelector)
        .content
        .querySelector(".card")
        .cloneNode(true);
    
        return cardElement;
    }


    getCardElement() {
        this._cardElement = this._getTemplate();
        this._cardImage = this._cardElement.querySelector(".card__image");
        this._cardTitle = this._cardElement.querySelector(".card__title");
    
        this._cardTitle.textContent = this._imageTitle;
        this._cardImage.src = this._imageLink;
        this._cardImage.alt = this._imageTitle;
    
        this._setEventListeners();
    
        return this._cardElement;
    }

    _setEventListeners() {
   
        this._cardElement
        .querySelector(".card__like-button")
        .addEventListener("click", (evt) => this._handleCardLike(evt));
   
        this._cardElement
        .querySelector(".card__delete-button")
        .addEventListener("click", () => this._cardElement.remove());
    
        this._cardImage.addEventListener("click", () => this._handleCardImage());
     
    } 

    _handleCardLike(evt) {
        evt.target.classList.toggle("card__like-button_is-active");
    }

    _handleCardImage() {

        const imageModal = document.querySelector("#image-popup");
        const imagePopup = imageModal.querySelector(".popup__image");
        const imageCaption = imageModal.querySelector(".popup__caption");

        imagePopup.src = this._imageLink;
        imagePopup.alt = this._imageTitle;
        imageCaption.textContent = this._imageTitle;
        openModal(imageModal);
    }

}


