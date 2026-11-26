export default class FormValidator{

  constructor(config, formElement){
    this._inputElement = config.inputElement;
    this._errorClass = config.errorClass;
    this._errorActive = config.errorActive;
    this._submitButtonSelector = config.submitButtonSelector;
    this._form = formElement;

    this._inputList = Array.from(this._form.querySelectorAll(this._inputElement));
    this._submitButton = this._form.querySelector(this._submitButtonSelector);
  }

  _showInputError(inputElement, errorMessage) {
    const errorElement = this._form.querySelector(`.${inputElement.id}-error`);
    inputElement.classList.add(this._errorClass);
    errorElement.textContent = errorMessage;
    errorElement.classList.add(this._errorActive);
  }

  _hideInputError(inputElement) {
    const errorElement = this._form.querySelector(`.${inputElement.id}-error`);
    inputElement.classList.remove(this._errorClass);
    errorElement.textContent = "";
    errorElement.classList.remove(this._errorActive);
  }

  _checkInputValidity(inputElement) {
    if (!inputElement.validity.valid) {
      this._showInputError(inputElement, inputElement.validationMessage);
    } else {
      this._hideInputError(inputElement);
    }
  }

  _toggleButtonState() {
    const allValid = this._inputList.every((input) => input.validity.valid);
    this._submitButton.disabled = !allValid;
  }

  setEventListeners() {
    this._toggleButtonState();

    this._inputList.forEach((inputElement) => {
      inputElement.addEventListener("input", () => {
        this._checkInputValidity(inputElement);
        this._toggleButtonState();
      });
    });
  }

  resetValidation() {
    this._toggleButtonState();
    this._inputList.forEach((inputElement) => {
      this._hideInputError(inputElement);
    });
  }

  
}
