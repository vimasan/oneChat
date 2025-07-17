export class Validator {
  static alias(alias: string) {
    if (typeof alias !== 'string') throw new Error('alias must be a string');
    if (alias.length <= 3 || alias.length >= 30) throw new Error('alias must be between 3 and 30 characters long');
    return ;
  }
  static email(email: string) {
    if (typeof email !== 'string') throw new Error('Email must be a string');
    //const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
    if (!regex.test(email)) throw new Error('Email is not valid3');
  }

  static password(password: string) {
    if (typeof password !== 'string') throw new Error('password must be a string');
    if (password.length < 6) throw new Error('password must be at least 3 characters long');
    // const regex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    // if(!regex.test(password)) throw new Error('Password must contain at least one lowercase letter, one uppercase letter, and one number');
  }

}