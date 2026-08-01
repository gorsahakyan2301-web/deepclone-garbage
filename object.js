function deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }
    let clone = {};
    for (let key in obj) {
        clone[key] = deepClone(obj[key]);
    }
    return clone;
}
let original = {
    name: "Gor",
    address: {
        city: "Vanadzor",
        country: "Armenia"
    }
};
let clone = deepClone(original);
clone.address.city = "Yerevan";
clone.name = "Anush"
alert(`City: ${original.address.city}; Name: ${original.name}`); 
alert(`City: ${clone.address.city}; Name: ${clone.name}`);    



