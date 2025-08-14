const obj = (a, b) => {
    return Object.assign(Object.assign({}, a), b);
};
const newObj = obj({ name: "Nguyễn Văn A" }, { age: 19 });
console.log(newObj);
