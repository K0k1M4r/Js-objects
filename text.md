Session 27: Objects
ფოკუსი: object literals, properties, methods, destructuring returns, this, Object.keys/values/entries, objects vs arrays, functions vs methods.
სავარჯიშო 1: Library Member Profile
მიზანი: შექმენი ერთი მომხმარებლის object, რომელსაც ექნება state და რამდენიმე method. ივარჯიშე object literal-ზე, property access-ზე და property manipulation-ზე.
გამოსაყენებელი თემები: object literal, key-value pairs, dot notation, bracket notation, add/update/delete properties, methods
ნაბიჯები:
შექმენი `member` object შემდეგი properties-ით: `id`, `firstName`, `lastName`, `membershipType`, `borrowedBooks`.
დაამატე method `getFullName()`, რომელიც აბრუნებს სახელს და გვარს ერთად.
დაამატე method `borrowBook(bookTitle)`, რომელიც `borrowedBooks` array-ში ამატებს წიგნს.
დაამატე method `returnBook(bookTitle)`, რომელიც array-დან შლის კონკრეტულ წიგნს.
dot notation-ით წაიკითხე `membershipType`; bracket notation-ით წაიკითხე dynamic key, მაგალითად `const field = "firstName"`.
დაამატე ახალი property `isActive`, შეცვალე `membershipType`, შემდეგ წაშალე რაიმე არასაჭირო property.
Starter code:
const member = {
  id: 1,
  firstName: "Nino",
  lastName: "Beridze",
  membershipType: "standard",
  borrowedBooks: [],

  getFullName() {
    // return full name
  },

  borrowBook(bookTitle) {
    // add bookTitle to borrowedBooks
  },

  returnBook(bookTitle) {
    // remove bookTitle from borrowedBooks
  }
};

const field = "firstName";
console.log(member[field]);
Expected usage / output idea:
member.borrowBook("Clean Code");
member.borrowBook("Eloquent JavaScript");
member.returnBook("Clean Code");

console.log(member.getFullName()); // Nino Beridze
console.log(member.borrowedBooks); // ["Eloquent JavaScript"]
მინიშნებები:
`returnBook`-ში გამოიყენე `filter()`.
`this.borrowedBooks` მიუთითებს იგივე object-ის borrowedBooks property-ზე.
Bonus challenge:
დაამატე `getBorrowedBooksCount()` method, რომელიც აბრუნებს რამდენი წიგნი აქვს მომხმარებელს გატანილი.
სავარჯიშო 2: Product Catalog Manager
მიზანი: შექმენი products object, სადაც key არის product code, value კი product object. გამოიყენე `Object.keys()`, `Object.values()` და `Object.entries()` ინფორმაციის array-ებად გადასაყვანად.
გამოსაყენებელი თემები: nested objects, Object.keys(), Object.values(), Object.entries(), iteration, dot/bracket notation
ნაბიჯები:
შექმენი `catalog` object, სადაც `products` არის object და ინახავს მინიმუმ 4 პროდუქტს.
თითოეულ პროდუქტს ჰქონდეს `title`, `price`, `category`, `inStock`.
შექმენი method `getProductCodes()`, რომელიც აბრუნებს product keys-ს.
შექმენი method `getAvailableProducts()`, რომელიც აბრუნებს მხოლოდ `inStock: true` პროდუქტებს.
შექმენი method `getCatalogReport()`, რომელიც `Object.entries()`-ით აბრუნებს report strings-ს: `code - title - price`.
dynamic key-ით წაიკითხე კონკრეტული product, მაგალითად `catalog.products[selectedCode]`.
Starter code:
const catalog = {
  products: {
    p100: { title: "Laptop", price: 2500, category: "tech", inStock: true },
    p200: { title: "Mouse", price: 80, category: "tech", inStock: true },
    p300: { title: "Desk", price: 400, category: "furniture", inStock: false }
  },

  getProductCodes() {
    // Object.keys(...)
  },

  getAvailableProducts() {
    // Object.values(...).filter(...)
  },

  getCatalogReport() {
    // Object.entries(...).map(...)
  }
};
Expected usage / output idea:
console.log(catalog.getProductCodes());
// ["p100", "p200", "p300"]

console.log(catalog.getAvailableProducts());
// products with inStock true

console.log(catalog.getCatalogReport());
// ["p100 - Laptop - 2500", ...]
მინიშნებები:
`Object.values(this.products)` კარგია მაშინ, როცა product code არ გჭირდება.
`Object.entries(this.products)` გამოიყენე, როცა code-იც გჭირდება და product object-იც.
სავარჯიშო 3: Student Gradebook
მიზანი: შექმენი student object, რომელსაც აქვს state, methods და `this`-ის გამოყენება. მიზანია object method-ებმა იმუშაონ საკუთარ data-ზე.
გამოსაყენებელი თემები: methods, this, Object.values(), Object.entries(), regular functions vs arrow functions
ნაბიჯები:
შექმენი `student` object properties-ით: `firstName`, `lastName`, `grades`.
`grades` იყოს object: `{ math: 90, english: 85, history: 78 }`.
დაამატე `getFullName()` method.
დაამატე `getAverageGrade()` method, რომელიც `Object.values(this.grades)`-ით ითვლის საშუალოს.
დაამატე `getGradeReport()` method, რომელიც `Object.entries(this.grades)`-ით აბრუნებს strings array-ს.
ცალკე სცადე იგივე method arrow function-ით და ახსენი კომენტარით რატომ არ უნდა გამოვიყენოთ arrow function, როცა `this` გვჭირდება.
Starter code:
const student = {
  firstName: "Giorgi",
  lastName: "Maisuradze",
  grades: {
    math: 90,
    english: 85,
    history: 78
  },

  getFullName() {
    // use this.firstName and this.lastName
  },

  getAverageGrade() {
    // use Object.values(this.grades)
  },

  getGradeReport() {
    // use Object.entries(this.grades)
  }
};
Expected usage / output idea:
console.log(student.getFullName()); // Giorgi Maisuradze
console.log(student.getAverageGrade()); // 84.333...
console.log(student.getGradeReport());
// ["math: 90", "english: 85", "history: 78"]
მინიშნებები:
Average-ისთვის `reduce()` გამოიყენე.
Method shorthand syntax გამოიყენე: `getFullName() { ... }`.
Bonus challenge:
დაამატე `getBestSubject()` method, რომელიც აბრუნებს `{ subject, grade }` object-ს.
სავარჯიშო 4: User Settings from Function Return
მიზანი: ივარჯიშე function-იდან დაბრუნებული object-ის destructuring-ზე და ამ data-ს object method-ებში გამოყენებაზე.
გამოსაყენებელი თემები: destructuring function returns, object creation, shorthand properties, methods
ნაბიჯები:
შექმენი function `getDefaultSettings()`, რომელიც აბრუნებს object-ს: `theme`, `language`, `notifications`, `layout`.
destructuring-ით ამოიღე `theme` და `language`.
ამ values-ით შექმენი `userSettings` object shorthand syntax-ით.
`userSettings`-ში დაამატე method `describeSettings()`, რომელიც აბრუნებს readable sentence-ს.
დაამატე method `updateSetting(key, value)`, რომელიც dynamic key-ით ცვლის setting-ს.
Starter code:
function getDefaultSettings() {
  return {
    theme: "dark",
    language: "en",
    notifications: true,
    layout: "grid"
  };
}

const { theme, language } = getDefaultSettings();

const userSettings = {
  theme,
  language,

  describeSettings() {
    // return summary
  },

  updateSetting(key, value) {
    // this[key] = value
  }
};
Expected usage / output idea:
console.log(userSettings.describeSettings());
userSettings.updateSetting("theme", "light");
console.log(userSettings.theme); // light
მინიშნებები:
`const { theme, language } = getDefaultSettings()` არის მთავარი ნაწილი.
`updateSetting`-ში dot notation არ გამოგადგება, რადგან key dynamic-ია.
სავარჯიშო 5: Mini CRM: Customers Array + Customer Objects
მიზანი: გაარჩიე როდის ვიყენებთ object-ს და როდის array-ს. შექმენი customers list, სადაც თითო customer არის object თავისი methods-ით ან helper methods-ით CRM object-ში.
გამოსაყენებელი თემები: objects vs arrays, array of objects, methods, this, bracket notation
ნაბიჯები:
შექმენი `crm` object, რომელსაც აქვს `customers` array.
თითო customer იყოს object properties-ით: `id`, `name`, `email`, `status`.
დაამატე method `addCustomer(customer)`.
დაამატე method `findCustomerById(id)`.
დაამატე method `updateCustomerField(id, field, value)`, რომელიც dynamic field-ს ცვლის.
დაამატე method `getCustomersByStatus(status)`, რომელიც აბრუნებს filtered array-ს.
Starter code:
const crm = {
  customers: [],

  addCustomer(customer) {
    // push customer
  },

  findCustomerById(id) {
    // find by id
  },

  updateCustomerField(id, field, value) {
    // find customer and update customer[field]
  },

  getCustomersByStatus(status) {
    // filter by status
  }
};
Expected usage / output idea:
crm.addCustomer({ id: 1, name: "Alice", email: "a@example.com", status: "active" });
crm.addCustomer({ id: 2, name: "Bob", email: "b@example.com", status: "inactive" });

crm.updateCustomerField(1, "status", "inactive");
console.log(crm.getCustomersByStatus("inactive"));
მინიშნებები:
`customers` array-ია, რადგან ბევრი customer გვაქვს.
თითო customer object-ია, რადგან ერთი customer-ს ბევრი property აქვს.
სავარჯიშო 6: Order Summary Engine
მიზანი: შექმენი order object, რომელიც items array-ს ამუშავებს და summary-ს აბრუნებს. გამოიყენე Object methods იმ ადგილებში, სადაც item details object-ადაა შენახული.
გამოსაყენებელი თემები: nested objects, array of objects, Object.keys(), Object.entries(), methods, this
ნაბიჯები:
შექმენი `order` object properties-ით: `id`, `customer`, `items`.
`items` array-ში თითო item-ს ჰქონდეს `title`, `price`, `quantity`, `details` object.
`details` object-ში ჩაწერე, მაგალითად, `brand`, `warranty`, `color`.
შექმენი `getTotal()` method, რომელიც ითვლის ჯამს.
შექმენი `getItemDetailsReport(itemIndex)` method, რომელიც `Object.entries()`-ით აბრუნებს კონკრეტული item-ის details report-ს.
შექმენი `getAllDetailKeys()` method, რომელიც აბრუნებს ყველა details key-ს unique array-ად.
Starter code:
const order = {
  id: 101,
  customer: "Nino",
  items: [
    {
      title: "Laptop",
      price: 2500,
      quantity: 1,
      details: { brand: "Lenovo", warranty: "2 years", color: "grey" }
    },
    {
      title: "Mouse",
      price: 80,
      quantity: 2,
      details: { brand: "Logitech", color: "black" }
    }
  ],

  getTotal() {
    // reduce items
  },

  getItemDetailsReport(itemIndex) {
    // Object.entries(this.items[itemIndex].details)
  },

  getAllDetailKeys() {
    // collect Object.keys(item.details)
  }
};
Expected usage / output idea:
console.log(order.getTotal()); // 2660
console.log(order.getItemDetailsReport(0));
// ["brand: Lenovo", "warranty: 2 years", "color: grey"]
console.log(order.getAllDetailKeys());
// e.g. ["brand", "warranty", "color"]
მინიშნებები:
Unique array-ისთვის შეგიძლია გამოიყენო `includes()` შემოწმება.
`Object.keys(item.details)` გაძლევს details-ის field names-ს.
სავარჯიშო 7: API User Response Transformer
მიზანი: დამუშავე function return object, destructuring და transformation. მიზანია raw API-like object გადააქციო უფრო სუფთა object-ად.
გამოსაყენებელი თემები: destructuring function returns, nested objects, object shorthand, methods, objects vs arrays
ნაბიჯები:
შექმენი function `getApiUser()`, რომელიც აბრუნებს nested object-ს: `id`, `profile`, `contact`, `roles`.
destructuring-ით ამოიღე `profile.firstName`, `profile.lastName`, `contact.email`, `roles`.
შექმენი `appUser` object, რომელსაც ექნება `fullName`, `email`, `roles`.
`appUser`-ში დაამატე method `hasRole(role)`, რომელიც roles array-ში ამოწმებს role-ს.
დაამატე method `getPublicData()`, რომელიც აბრუნებს object-ს მხოლოდ public fields-ით.
Starter code:
function getApiUser() {
  return {
    id: 7,
    profile: {
      firstName: "Mariam",
      lastName: "Kapanadze"
    },
    contact: {
      email: "mariam@example.com",
      phone: "+995555111222"
    },
    roles: ["student", "mentor"]
  };
}

// destructure here

const appUser = {
  // fullName, email, roles

  hasRole(role) {
    // return true/false
  },

  getPublicData() {
    // return object
  }
};
Expected usage / output idea:
console.log(appUser.hasRole("mentor")); // true
console.log(appUser.getPublicData());
// { fullName: "Mariam Kapanadze", email: "mariam@example.com", roles: [...] }
მინიშნებები:
Nested destructuring შეგიძლია ასე: `const { profile: { firstName } } = getApiUser()`.
თუ ძალიან გართულდა, ჯერ შეინახე result ცვლადში და შემდეგ destructure გააკეთე.
სავარჯიშო 8: Bank Account Lite: Methods, this, entries
მიზანი: შექმენი bank account-ის intermediate ვერსია Session 27-ის ფარგლებში: properties, methods, `this`, `Object.entries()` და report generation.
გამოსაყენებელი თემები: properties, methods, this, Object.values(), Object.entries(), functions vs methods
ნაბიჯები:
შექმენი `account` object properties-ით: `owner`, `transactions`.
`transactions` იყოს object, სადაც key არის transaction id, value კი `{ type, amount }`.
შექმენი `deposit(id, amount)` method, რომელიც transactions-ში dynamic key-ით ამატებს deposit-ს.
შექმენი `withdraw(id, amount)` method, რომელიც ამატებს withdraw transaction-ს.
შექმენი `getBalance()` method, რომელიც `Object.values()`-ით ითვლის deposit-minus-withdraw balance-ს.
შექმენი `getTransactionReport()` method, რომელიც `Object.entries()`-ით აბრუნებს readable report-ს.
Starter code:
function formatTransaction(id, transaction) {
  return `${id}: ${transaction.type} - ${transaction.amount}`;
}

const account = {
  owner: "Alice",
  transactions: {},

  deposit(id, amount) {
    // this.transactions[id] = { type: "deposit", amount }
  },

  withdraw(id, amount) {
    // this.transactions[id] = { type: "withdraw", amount }
  },

  getBalance() {
    // Object.values(this.transactions).reduce(...)
  },

  getTransactionReport() {
    // Object.entries(this.transactions).map(...)
  }
};
Expected usage / output idea:
account.deposit("tx001", 500);
account.withdraw("tx002", 120);
account.deposit("tx003", 200);

console.log(account.getBalance()); // 580
console.log(account.getTransactionReport());
// ["tx001: deposit - 500", ...]
