
// // console.log(users.reduse((prev.user) => user.agre + prev, 0)/users.length);


// // const roles = { admin: "Alice", user: "Bob", guest: "Charlie" };

// // console.log(invertObject(roles)); // { Alice: "admin", Bob: "user", Charlie: "guest" }


// // const invertObject = () => {
// //    Object.fromEntries( console.log(Object.entries(Object).map((el) => [el[1], el[0]));)
    
// // }
// // console.log();


// // OOП - обьектно ориентированное программирование

// // const obj1 = {
// //     type:"cat",
// //     hastail:true,
// //     weight: 4,
// //     height:24,
// //     voice () {
// //         console.log("Meow");
        
// //     }
// // }

// // const obj2 = {
// //     type:"dog",
// //     hastail:true,
// //     weight: 90,
// //     height:90,
// //     voice () {
// //         console.log("Woof");
// //     }
// // }

// // obj1.voice();
// // obj2.voice();

// class Object {
//     // инкапсуляция - запрещать извне менять значения
//     #weight; 
//     constructor (type,hastail,weight,height,sound) {
//         this.type = type;
//         this.hastail = hastail;
//         this.#weight = weight;
//         this.height = height;
//         this.sound = sound;
//     }
//     voice() {
//         console.log(`${this.type} прозвучил: ${this.sound}`);
        
//     }

//     getWeight() {
//         console.log(this.#weight);
        
//     }

//     feed(food) {
//         console.log(`Вы покормили ${this.type} ${food}. Теперь у животного ${++this.#weight}`);
        
//     }
// }

// class Dog extends Object {
//     #weight;
//     constructor(type,hastail,weight,height,sound,breed) {
//         super(type,hastail,weight,height,sound)
//         this.#weight = weight,
//         this.breed = breed;
//     }

//     feed(food) {
//         this.#weight++;
//         console.log(`Вы покормили ${this.type} ${food}. Теперь у животного ${++this.#weight}`);

//     }
// }

// const cat = new Object("cat",true,5,24,"Meow");
// const dog = new Dog ("dog",true,10,50,"Woof","Bulldog");

// // console.log(cat);
// // console.log(dog);
// // dog.voice();

// // cat.getWeight();
// // cat.feed("Корм")
// // cat.feed("Корм")
// // cat.feed("Корм")
// // cat.feed("Корм")
// // cat.feed("Корм")

// dog.getWeight();
// dog.feed("Корм");
// //полиморфизм
// cat.getWeight();
// cat.feed("Корм");


//dz1

class cars {
    #wheels;
    constructor( model, color, wheels, fuel) {
        this.model = model;
        this.color = color;
        this.#wheels = wheels;
        this.fuel = fuel;
    }

    start() {
        if (this.fuel > 0) {
        this.fuel--;
        console.log(`Машина ${this.model} заведена. Осталось топлива: ${this.fuel}`);
        } else {
        console.log(`Машина ${this.model} не может завестись — нет топлива.`);
        }
  }

    get wheels() {
        return this.#wheels;
  }
}


class BMW extends cars {
    #masterage;
    constructor(model,color, wheels, fuel,masterage) {
        super(model,color, wheels, fuel)
        this.#masterage = masterage;
    }


      start() {
        if (this.#masterage >= 18) {
        console.log(`${this.model} владелец машины. Возраст водителя: ${this.#masterage} лет`);
        } else {
        console.log(`${this.model} не явлется водителем - несовершеннолетний`);
        }
    }


    get master() {
        return this.#masterage = masterage;
    }
}

class Ford extends cars {
    #size;
    constructor(model,color, wheels, fuel,size) {
        super(model,color, wheels, fuel)
        this.#size = size;
    }

    get size() {
        return this.#size = size;
    }
}

class Subaru extends cars {
    #sound;
    constructor(model,color, wheels, fuel,sound) {
        super(model,color, wheels, fuel)
        this.#sound = sound;
    }


    start() {
        console.log(`${this.model} заводится с громким звуком: ${this.#sound}`);
        super.start(); 
    }

  
}

const bmw = new BMW("bmw","black",20,10,20);
const ford = new Ford("ford","white",17,15);
const subaru = new Subaru("subaru","blue", 13, 20,"Brrr");


bmw.start();
ford.start();
subaru.start()


