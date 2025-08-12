"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    move() {
        console.log("Đang di chuyển");
    }
}
class Cat extends Animal {
    makeSound() {
        console.log("Meow Meow");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Gâu Gâu");
    }
}
let cat = new Cat;
cat.makeSound();
cat.move();
let dog = new Dog;
dog.makeSound();
dog.move();
