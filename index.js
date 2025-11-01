import { LocalSupplier } from './LocalSupplier.js';

const supplier1 = new LocalSupplier("ООО Ромашка", 4.7, true, true);
const supplier2 = new LocalSupplier("ИП Васильев", 3.9, false, false);

const suppliers = [supplier1, supplier2];

suppliers.forEach(s => s.show());
