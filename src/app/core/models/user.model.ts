export class UserModel {

  public id: string;
  public firstName: string;
  public lastName: string;
  public email: string;
  public password: string;
  public clientId: number;
  public phone: string;
  public birthday: string;
  public token: string;

  constructor(data: any) {
    const init = Object.assign({
      id: '',
      firstname: '',
      lastname: '',
      email: '',
      password: '',
      clientId: '',
      phone: '',
      birthday: '',
      token: '',
    }, data);

    this.id = init.id;
    this.firstName = init.firstname;
    this.lastName = init.lastname;
    this.email = init.email;
    this.password = init.password;
    this.clientId = init.clientId;
    this.phone = init.phone;
    this.birthday = init.birthday;
    this.token = init.token;
  }

  public get fullName() {
    return this.firstName + ' ' + this.lastName;
  }

}
