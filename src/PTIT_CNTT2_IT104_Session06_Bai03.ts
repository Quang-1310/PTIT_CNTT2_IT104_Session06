abstract class Animal{
    abstract makeSound(): void; 

    move(): void{
        console.log("Đang di chuyển"); 
        
    }
}

class Cat extends Animal{
    makeSound(): void{
        console.log("Meow Meow");
        
    }
}

class Dog extends Animal{
    makeSound(): void{
        console.log("Gâu Gâu");
        
    }
}

let cat = new Cat;
cat.makeSound();
cat.move()

let dog = new Dog;
dog.makeSound();
dog.move();