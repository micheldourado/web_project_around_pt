export default class Card{

    constructor(data, cardSelector, handleCardClick, handleDeleteClick, handleLikeClick){
        this._imageTitle = data.name;
        this._imageLink = data.link;
        this._id = data._id;
        this._isLiked = data.isLiked;
        this._cardSelector = cardSelector;
        this._handleCardClick = handleCardClick;
        this._handleDeleteClick = handleDeleteClick;
        this._handleLikeClick = handleLikeClick;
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

        this._likeButton = this._cardElement.querySelector(".card__like-button");

        if(this._isLiked){
           this._likeButton.classList.add("card__like-button_is-active"); 
        }
    
        this._setEventListeners();
    
        return this._cardElement;
    }

    _setEventListeners() {
   
        this._likeButton.addEventListener("click", () => this._handleLikeClick(this));
        
        this._cardElement
        .querySelector(".card__delete-button")
        .addEventListener("click", () => this._handleDeleteClick(this));
        
        this._cardImage.addEventListener("click", () => {
            this._handleCardClick({name: this._imageTitle, link: this._imageLink })});
     
    } 

    isLiked() {
        return this._isLiked;
    }

    setLikeState(isLiked) {
        this._isLiked = isLiked;
        if (this._isLiked) {
            this._likeButton.classList.add("card__like-button_is-active");
        } else {
            this._likeButton.classList.remove("card__like-button_is-active");
        }
    }

    deleteCard() {
        this._cardElement.remove();
        this._cardElement = null; // boa prática para liberar memória
    }

}


