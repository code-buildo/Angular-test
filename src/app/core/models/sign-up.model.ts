export class SignUpModel {

  public firstName: string;
  public lastName: string;
  public email: string;
  public password: string;
  public phone: string;

  constructor(data: any) {
    const init = Object.assign({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      phone: '',
    }, data);

    this.firstName = init.firstName;
    this.lastName = init.lastName;
    this.email = init.email;
    this.password = init.password;
    this.phone = init.phone;
  }
}
