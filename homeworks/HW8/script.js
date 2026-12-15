function deepCopy(value) {
    if (value === undefined) {
        return undefined;
    }
    if (value === null) {
        return null;
    }
    if (Number.isNaN(value)) {
        return NaN;
    }
    if (typeof value === 'function') {
        return value;
    }
    if (typeof value !== 'object') {
        return value;
    }
    const copy = Array.isArray(value) ? [] : {};
    for (const key of Object.keys(value)) {
        copy[key] = deepCopy(value[key]);
    }
    return copy;
}
const user = {
    name: 'Anna',
    age: 25,
    isStudent: true,
    address: {
        city: 'Lutsk',
        street: 'Main Street'
    },
    hobbies: ['reading', 'traveling', 'music'],
    job: undefined,
    salary: null,
    rating: NaN,

    sayHello: function() {
        return `Hello, my name is ${this.name}`;
    },

    getAge: function() {
        return this.age;
    }
};

const copiedUser = deepCopy(user);

console.log('Оригінальний об’єкт:', user);
console.log('Скопійований об’єкт:', copiedUser);

console.log('Перевірка функції:', copiedUser.sayHello());
console.log('Перевірка віку:', copiedUser.getAge());

console.log('Перевірка undefined:', copiedUser.job);
console.log('Перевірка null:', copiedUser.salary);
console.log('Перевірка NaN:', copiedUser.rating);

copiedUser.address.city = 'Kyiv';
copiedUser.hobbies.push('dancing');

console.log('Місто в оригіналі:', user.address.city);
console.log('Місто в копії:', copiedUser.address.city);

console.log('Хобі в оригіналі:', user.hobbies);
console.log('Хобі в копії:', copiedUser.hobbies);
