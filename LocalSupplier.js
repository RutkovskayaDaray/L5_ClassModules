import { Supplier } from './Supplier.js';

export class LocalSupplier extends Supplier {
  constructor(name, rating, isCertified, isLocal) {
    super(name, rating, isCertified);
    this._isLocal = isLocal;
  }

  get isLocal() {
    return this._isLocal;
  }

  set isLocal(value) {
    this._isLocal = value;
  }

  show() {
    super.show();
    console.log(`Local: ${this._isLocal}`);
  }

  delete() {
    super.delete();
    delete this._isLocal;
  }

  copy() {
    return this;
  }

  static clone(instance) {
    return new LocalSupplier(instance.name, instance.rating, instance.isCertified, instance.isLocal);
  }
}
