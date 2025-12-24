
// Object Instantiation - Form 1

const notebook1 = new Object();
notebook1.preco = 6900
notebook1.peso = .700
notebook1.install_RAM = function(r){
    notebook1.RAM += r}
notebook1["screen_size"] = 24 // Form 1.2

console.log(notebook1)


// Object Instantiation - Form 2 - Object Literal Sintax

const notebook2 = {
    preco: 6000,
    peso: 1,
    install_SSD: function(r){
        notebook1.SSD += r
    }
}

console.log(notebook2)


// Delete a property

delete notebook2["preco"] // Form 1
delete notebook1.preco // Form 2
console.log(notebook1)
console.log(notebook2)


// It can become complex...

const product = {
    name: "Photoshop",
    price: 499,
    developer: { // an object within an object
        name: "Adobe",
        contact: "contact@adobe.com",
        adress: {
            country: "EUA",
            city: "New York",
            district: "West Zone",
            number: 443
        }
    },
    website: "photoshop.adobe.com",
    branches: [
        berlin_branch = {city: "Berlin"}, // now: berlin_branch = product.branches[0]. Just to call it in aa easier way
        {city: "Rio de Janeiro"} // i didnt gave any name to this object, so is just product.branches[1]
    ]
}

console.log()
console.log(product)

// how to access a property of a complex object? 
console.log(`\nform 1 - ${product["developer"]["adress"]["city"]}`) // form 1 
console.log(`form 2 - ${product.developer.adress.city}`) // form 2

console.log(`...branches[0].city: ${product.branches[0].city}`) // element 0 of the array of the property "branches" of the object "product" -> which is an Object with the property city: "berlin"
console.log(`...branches[1]["city"]: ${product["branches"][1]["city"]}`) // element 1 of the array of the property "branches" of the object "product" -> which is an Object with the property city: "rio de janeiro"
console.log(`berlin_branch["city"]: ${berlin_branch["city"]}`) // this is how I named the element 0 of the array of branches of the object product.