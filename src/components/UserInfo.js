export default class UserInfo {
    constructor({ nameSelector, descriptionSelector, avatarSelector }) {
        this._profileName = document.querySelector(nameSelector);
        this._profileDescription = document.querySelector(descriptionSelector);
        this._avatarElement= document.querySelector(avatarSelector);
    }

    getUserInfo() {
        return {
            name: this._profileName.textContent,
            description: this._profileDescription.textContent
        }
    }

    setUserInfo({ name, description, avatar }) {
        if (name){
            this._profileName.textContent = name;
        }
        if (description){
            this._profileDescription.textContent = description;
        }
        if (avatar){
            this._avatarElement.src = avatar;
        }
        
    }
}