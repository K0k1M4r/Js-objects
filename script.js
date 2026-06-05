// 1

const member = {
  id: 1,
  firstName: "Nino",
  lastName: "Beridze",
  membershipType: "standard",
  borrowedBooks: [],

  
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },

  
  borrowBook(bookTitle) {
    this.borrowedBooks.push(bookTitle);
  },

  
  returnBook(bookTitle) {
    this.borrowedBooks = this.borrowedBooks.filter(book => book !== bookTitle);
  },

  
  getBorrowedBooksCount() {
    return this.borrowedBooks.length;
  }
};


console.log(member.membershipType); // dot notation: "standard"

const field = "firstName";
console.log(member[field]); // bracket notation: "Nino"


member.isActive = true;              // დამატება
member.membershipType = "premium";   // შეცვლა
delete member.id;                    // წაშლა (მაგალითად ID)


member.borrowBook("Clean Code");
member.borrowBook("Eloquent JavaScript");
console.log(member.borrowedBooks); // ["Clean Code", "Eloquent JavaScript"]

member.returnBook("Clean Code");
console.log(member.borrowedBooks); // ["Eloquent JavaScript"]

console.log(member.getFullName()); // "Nino Beridze"
console.log(member.getBorrowedBooksCount()); // 1




// 2

const catalog = {
  products: {
    p100: { title: "Laptop", price: 2500, category: "tech", inStock: true },
    p200: { title: "Mouse", price: 80, category: "tech", inStock: true },
    p300: { title: "Desk", price: 400, category: "furniture", inStock: false },
    p400: { title: "Keyboard", price: 150, category: "tech", inStock: true }
  },

  
  getProductCodes() {
    return Object.keys(this.products);
  },

  
  getAvailableProducts() {
    return Object.values(this.products).filter(product => product.inStock);
  },

  
  getCatalogReport() {
    return Object.entries(this.products).map(([code, product]) => {
      return `${code} - ${product.title} - ${product.price}`;
    });
  }
};


const selectedCode = "p200";
console.log(catalog.products[selectedCode]); 
// { title: "Mouse", price: 80, category: "tech", inStock: true }


console.log(catalog.getProductCodes()); 
// ["p100", "p200", "p300", "p400"]

console.log(catalog.getAvailableProducts()); 
// აბრუნებს ლეპტოპის, მაუსის და კლავიატურის ობიექტების მასივს (Desk-ის გარეშე)

console.log(catalog.getCatalogReport()); 
// [
//   "p100 - Laptop - 2500",
//   "p200 - Mouse - 80",
//   "p300 - Desk - 400",
//   "p400 - Keyboard - 150"
// ]


// 3

const student = {
  firstName: "Giorgi",
  lastName: "Maisuradze",
  grades: { math: 90, english: 85, history: 78 },

  
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },

  
  getAverageGrade() {
    const gradeValues = Object.values(this.grades);
    if (gradeValues.length === 0) return 0;
    
    const sum = gradeValues.reduce((acc, current) => acc + current, 0);
    return sum / gradeValues.length;
  },

  
  getGradeReport() {
    return Object.entries(this.grades).map(([subject, grade]) => {
      return `${subject}: ${grade}`;
    });
  },

  
  getBestSubject() {
    return Object.entries(this.grades).reduce((best, [subject, grade]) => {
      return grade > best.grade ? { subject, grade } : best;
    }, { subject: "", grade: -Infinity });
  },

  
  getAverageWithArrow: () => {
    return Object.values(this.grades); 
  }
};


console.log(student.getFullName()); // "Giorgi Maisuradze"
console.log(student.getAverageGrade()); // 84.33333333333333
console.log(student.getGradeReport()); // ["math: 90", "english: 85", "history: 78"]


console.log(student.getBestSubject()); // { subject: "math", grade: 90 }


// 4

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
    return `Current settings: Theme is ${this.theme} and language is set to '${this.language}'.`;
  },

  
  updateSetting(key, value) {
    this[key] = value;
  }
};


console.log(userSettings.describeSettings()); 
// "Current settings: Theme is dark and language is set to 'en'."


userSettings.updateSetting("theme", "light");
console.log(userSettings.theme); // "light"


userSettings.updateSetting("layout", "list");
console.log(userSettings.layout); // "list"

console.log(userSettings.describeSettings()); 
// "Current settings: Theme is light and language is set to 'en'."


// 5

const crm = {
  
  customers: [],

  
  addCustomer(customer) {
    this.customers.push(customer);
  },

  
  findCustomerById(id) {
    return this.customers.find(customer => customer.id === id);
  },

  
  updateCustomerField(id, field, value) {
    const customer = this.findCustomerById(id);
    if (customer) {
      customer[field] = value; // Bracket notation დინამიური გასაღებისთვის
    }
  },

  
  getCustomersByStatus(status) {
    return this.customers.filter(customer => customer.status === status);
  }
};


crm.addCustomer({ id: 1, name: "Alice", email: "a@example.com", status: "active" });
crm.addCustomer({ id: 2, name: "Bob", email: "b@example.com", status: "inactive" });
crm.addCustomer({ id: 3, name: "Charlie", email: "c@example.com", status: "active" });


crm.updateCustomerField(1, "status", "inactive"); // Alice-ის სტატუსი ხდება inactive
crm.updateCustomerField(2, "email", "bob.new@example.com"); // Bob-ის იმეილის განახლება


console.log(crm.findCustomerById(2)); 
// { id: 2, name: "Bob", email: "bob.new@example.com", status: "inactive" }

console.log(crm.getCustomersByStatus("inactive")); 
// აბრუნებს მასივს ორივე მომხმარებლით (Alice და Bob), რადგან ორივეს სტატუსია "inactive"


// 6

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
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  
  getItemDetailsReport(itemIndex) {
    const item = this.items[itemIndex];
    if (!item || !item.details) return []; 

    return Object.entries(item.details).map(([key, value]) => `${key}: ${value}`);
  },

  
  getAllDetailKeys() {
    const uniqueKeys = [];

    this.items.forEach(item => {
      const keys = Object.keys(item.details);
      
      keys.forEach(key => {
        
        if (!uniqueKeys.includes(key)) {
          uniqueKeys.push(key);
        }
      });
    });

    return uniqueKeys;
  }
};


console.log(order.getTotal()); 
// 2660 (რადგან (2500 * 1) + (80 * 2) = 2500 + 160 = 2660)

console.log(order.getItemDetailsReport(0)); 
// ["brand: Lenovo", "warranty: 2 years", "color: grey"]

console.log(order.getItemDetailsReport(1)); 
// ["brand: Logitech", "color: black"]

console.log(order.getAllDetailKeys()); 
// ["brand", "warranty", "color"] (გასაღები "warranty" მხოლოდ ერთგან იყო, მაგრამ მაინც დაემატა)


// 7

function getApiUser() {
  return {
    id: 7,
    profile: { firstName: "Mariam", lastName: "Kapanadze" },
    contact: { email: "mariam@example.com", phone: "+995555111222" },
    roles: ["student", "mentor"]
  };
}


const {
  profile: { firstName, lastName },
  contact: { email },
  roles
} = getApiUser();


const appUser = {
  fullName: `${firstName} ${lastName}`,
  email, 
  roles, 

  
  hasRole(role) {
    return this.roles.includes(role);
  },

  
  getPublicData() {
    return {
      fullName: this.fullName,
      email: this.email,
      roles: this.roles
    };
  }
};


console.log(appUser.hasRole("mentor"));  // true
console.log(appUser.hasRole("admin"));   // false
console.log(appUser.getPublicData());    
// { fullName: "Mariam Kapanadze", email: "mariam@example.com", roles: ["student", "mentor"] }



// 8

// გარე დამხმარე ფუნქცია (Regular Function) ტრანზაქციის დასაფორმატებლად
function formatTransaction(id, transaction) {
  return `${id}: ${transaction.type} - ${transaction.amount}`;
}

const account = {
  owner: "Alice",
  transactions: {}, 

  
  deposit(id, amount) {
    this.transactions[id] = { type: "deposit", amount };
  },

  
  withdraw(id, amount) {
    this.transactions[id] = { type: "withdraw", amount };
  },

  
  getBalance() {
    const txList = Object.values(this.transactions);
    
    return txList.reduce((balance, tx) => {
      if (tx.type === "deposit") {
        return balance + tx.amount;
      } else if (tx.type === "withdraw") {
        return balance - tx.amount;
      }
      return balance;
    }, 0);
  },

  
  getTransactionReport() {
    return Object.entries(this.transactions).map(([id, transaction]) => {
      
      return formatTransaction(id, transaction);
    });
  }
};


account.deposit("tx001", 500);
account.withdraw("tx002", 120);
account.deposit("tx003", 200);


console.log(account.getBalance()); // 580 (რადგან 500 - 120 + 200 = 580)
console.log(account.getTransactionReport()); 
// ["tx001: deposit - 500", "tx002: withdraw - 120", "tx003: deposit - 200"]
