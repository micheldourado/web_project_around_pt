import Popup from "./Popup.js";

export default class PopupWithImage extends Popup {
    constructor(popupSelector) {
        super(popupSelector);
        this._imagePopup = this._popup.querySelector(".popup__image");
        this._imageCaption = this._popup.querySelector(".popup__caption");

    }

    open({ name, link }) {
        this._imagePopup.src = link;
        this._imagePopup.alt = name;
        this._imageCaption.textContent = name;
        super.open();
    }

}