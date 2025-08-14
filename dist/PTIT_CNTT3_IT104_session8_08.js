const partialUpdate = (obj, updates) => {
    return Object.assign(Object.assign({}, obj), updates);
};
const object1 = { name: "Alice", age: 31, job: "Dev" };
const updates1 = { age: 31 };
console.log("Object 1: ", partialUpdate(object1, updates1));
const object2 = { name: "Bob", age: 30, job: "Designer" };
const updates2 = { name: "Trần Văn C", job: "Designer" };
console.log("Object 2: ", partialUpdate(object2, updates2));
