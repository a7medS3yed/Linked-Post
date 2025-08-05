export interface IUser {
    name:string,
    email:string,
    password:string,
    rePassword:string,
    dateOfBirth:string,
    gender:string,
}

export interface UserData {
    _id:string,
    name:string,
    email:string,
    dateOfBirth:string,
    gender:string,
    photo:string,
}

export interface LoginUser {
    email:string,
    password:string
}
export interface ChangePasswrod {
    
    password:string,
    newPassword:string
}
