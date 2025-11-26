"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const formatValue = (value) => {
    if (typeof value === "number") {
        return value * 10;
    }
    else if (typeof value === "string") {
        return `${(value).toUpperCase()}`;
    }
    else if (typeof value === "boolean") {
        return !value;
    }
};
const getLength = (value) => {
    if (typeof value === 'string') {
        return value.length;
    }
    else if (Array.isArray(value)) {
        return value.length;
    }
    return 0;
};
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getDetails() {
        return `'Name:${this.name},Age:${this.age}'`;
    }
}
const filterByRating = (inputs) => {
    const result = inputs.filter((input) => input.rating > 4);
    return result;
};
const filterActiveUsers = (input) => {
    const activeUser = input.filter((user) => user.isActive === true);
    return activeUser;
};
const printBookDetails = (input) => {
    console.log(`Title:${input.title} Author:${input.author} Published:${input.publishedYear} Available:${input.isAvailable ? 'Yes' : 'No'}`);
};
const myBook = {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    publishedYear: 1925,
    isAvailable: false,
};
const getUniqueValues = (num1, num2) => {
    const result = [];
    for (let i = 0; i < num1.length; i++) {
        if (!result.includes(num1[i])) {
            result.push(num1[i]);
        }
    }
    for (let i = 0; i < num2.length; i++) {
        if (!result.includes(num2[i])) {
            result.push(num2[i]);
        }
    }
    return result;
};
const calculateTotalPrice = (input) => {
    const result = input.reduce((previous, current) => {
        const calculatePrice = current.price * current.quantity;
        const finalResult = current.discount ? (calculatePrice * current.discount) / 100 : 0;
        return previous + (calculatePrice - finalResult);
    }, 0);
    return result;
};
//# sourceMappingURL=solution.js.map