interface IAnimal{
    name: string;
    category: string;
    sound(): string;
    getDetails(): string;
    move(): string;
    feed(): string;
}

abstract class Animal implements IAnimal{
    name: string;
    private age: number;
    category: string;
    sound(): string{
        return `Sound`;
    }
    getDetails(): string{
        return `Name: ${this.name} - Age: ${this.age} - Categery: ${this.category}`;
    }
    feed(): string{
        return `Feed`;
    }
    abstract move(): string;

    constructor(name: string, age: number, category: string){
        this.name = name;
        this.age = age;
        this.category = category;
    }
}

class Mammal extends Animal{
    furColor: string;
    constructor(name: string, age: number, category: string, furColor: string){
        super(name, age, category);
        this.furColor = furColor;
    }
    move(): string{
        return `Chạy`
    }

}

class Bird extends Animal{
    wingSpan: string;
    constructor(name: string, age: number, category: string, wingSpan: string){
        super(name, age, category);
        this.wingSpan = wingSpan;
    }
    move(): string{
        return `Bay`;
    }
}

class Reptile extends Animal{
    venomous: boolean;
    constructor(name: string, age: number, category: string, venomous: boolean){
        super(name, age, category);
        this.venomous = venomous;
    }
    move(): string{
        return `Bò`;
    }
}

class Zookeeper{
    careForAnimal(animal: Animal): void{
        console.log(`Care for ${animal.name}`);
        
    }

    report(animal: Animal): void{
        console.log(`report for ${animal.name}`);
        
    }
}

