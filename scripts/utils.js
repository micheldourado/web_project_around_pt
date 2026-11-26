let currentEscHandler = null;

export function openModal(modalElement) {
  modalElement.classList.add("popup_is-opened");
  currentEscHandler = escKeyPressed(modalElement);
  clickOutside(modalElement);
}

export function closeModal(modalElement) {
  modalElement.classList.remove("popup_is-opened");
  if (currentEscHandler) {
    document.removeEventListener("keydown", currentEscHandler);
    currentEscHandler = null; // Limpa a referência
  }
}

export function clickOutside(modalElement) {
  function handleDocumentClick(evt) {
    if (evt.target === modalElement) {
      closeModal(modalElement);
      document.removeEventListener("click", handleDocumentClick);
    }
  }

  document.addEventListener("click", handleDocumentClick);
}

export function escKeyPressed(modalElement) {
  function handleEscClose(evt) {
    if (evt.key === "Escape") {
      closeModal(modalElement);
      document.removeEventListener("keydown", handleEscClose);
    }
  }
  document.addEventListener("keydown", handleEscClose);
  return handleEscClose;
}
