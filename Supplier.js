export class Supplier {
    #internalCode = "SUP-001";
  
    constructor(name, rating, isCertified) {
      this._name = name;               // string
      this._rating = rating;           // number
      this._isCertified = isCertified; // boolean
    }
    get name() {
      return this._name;
    }
    set name(value) {
      this._name = value;
    }
  
    get rating() {
      return this._rating;
    }
    set rating(value) {
      this._rating = value;
    }
  
    get isCertified() {
      return this._isCertified;
    }
    set isCertified(value) {
      this._isCertified = value;
    }
    show() {
      console.log(`Name: ${this._name}, Rating: ${this._rating}, Certified: ${this._isCertified}`);
    }
  
    delete() {
      for (let key in this) {
        delete this[key];
      }
    }
  
    copy() {
      return this;
    }
    #verifySupplier() {
      this._isCertified = true;
    }
    static clone(instance) {
      return new Supplier(instance.name, instance.rating, instance.isCertified);
    }
  }
  