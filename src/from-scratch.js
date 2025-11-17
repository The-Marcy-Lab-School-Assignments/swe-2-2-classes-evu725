class Rectangle {
  constructor(length, width) {
    this.length = length;
    this.width = width;
  }

  getArea() {
    return this.length * this.width;
  }

  getPerimeter() {
    return (2 * this.length) + (2 * this.width);
  }

  isSquare() {
    return this.width === this.length;
  }
}

class Vehicle {
  passengers = [];

  constructor(type, capacity, color = 'black') {
    this.type = type;
    this.capacity = capacity;
    this.color = color;
  }

  paint(color) {
    this.color = color;
    return this.color;
  }

  addPassenger(passenger) {
    if (this.passengers.length >= this.capacity) {
      return -1;
    }

    this.passengers.push(passenger);
    return this.passengers.length;
  }
}

class PasswordManager {
  #password;

  constructor(password) {
    this.#password = password;
  }

  checkPassword(attempt) {
    return this.#password === attempt;
  }

  setPassword(oldPassword, newPassword) {
    if (this.#password !== oldPassword) {
      return false;
    }
    this.#password = newPassword;
    return true;
  }
}

class TodoList {
  #itemList = [];

  constructor(title) {
    this.title = title;
  }

  getItems() {
    return [...this.#itemList];
  }

  addItem(description) {
    this.#itemList.push(description);
    return this.#itemList.length;
  }

  removeItem(description) {
    const index = this.#itemList.indexOf(description);

    if (index === -1) {
      return null;
    }
    const [removedItem] = this.#itemList.splice(index, 1);
    return removedItem;
  }
}

class BankAccount {
  static allAccounts = [];
  static #totalBalance = 0;

  #balance;

  constructor(firstName, lastName, balance = 0) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.#balance = balance;

    BankAccount.#totalBalance += balance;
    BankAccount.allAccounts.push(this);
  }

  showBalance() {
    return `Your balance is $${this.#balance.toFixed(2)}`;
  }

  deposit(amount) {
    this.#balance += amount;
    BankAccount.#totalBalance += amount;
    return `Your balance is $${this.#balance.toFixed(2)}`;
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      return 'You do not have enough funds.';
    }
    this.#balance -= amount;
    BankAccount.#totalBalance -= amount;
    return `Your balance is $${this.#balance.toFixed(2)}.`;
  }

  static getTotalHoldings() {
    return Number(BankAccount.#totalBalance.toFixed(2));
  }
}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
