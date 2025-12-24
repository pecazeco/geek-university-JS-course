class Person{
    constructor(n, s){
        this._name = n
        this._sex = s
        this._weight = 0
    }

    // properties
    _name;
    _sex;
    _heigh;
    _hair_color;
    _weight;

    // setters and getters
    set heigh(h){
        this._heigh = h
    }
    get heigh(){
        return this._heigh
    }
    set hair_color(c){
        this._hair_color = c
    }
    set weight(w){
        this._weight = w 
    }
    get weight(){
        return this._weight
    }

    // other methods
    dye_hair(color){
        this._hair_color = color
        console.log(`${this._name} dyed ${(this._sex == "male")? "his" : "her"} hair ${color}`)
    }
    gain_weight(g = 1){
        this._weight+=g;
        console.log(`${this._name} gained ${g} kg and is ${this._weight} kg`)
    }
    
}

person1 = new Person("Gabriel", "male")
console.log(person1)


person1.hair_color = "black"
console.log(person1)
person1.dye_hair("red")
person1.gain_weight()
console.log(person1)

person1.amigo = 2 // i even can create a property that dont exist in its class
console.log(person1)