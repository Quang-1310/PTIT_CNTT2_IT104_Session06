interface changeSpeed{
    speedUp(): number;
    slowDown(): number;
    stop(): number;
}

class Vehicle implements changeSpeed{
    private speed: number;
    constructor(speed: number){
        this.speed = speed;
    }
    slowDown(): number{
        if(this.speed <=0){
            return this.speed
        }
        else{
            return --this.speed;
        }
    }

    stop(): number{
        return this.speed = 0;
    }

    speedUp(): number {
        return ++this.speed;
    }
}

let vehicle = new Vehicle(10);
console.log(`Vận tốc ${ vehicle.slowDown()} km/h`);
console.log(`Vận tốc ${ vehicle.speedUp()} km/h`);
console.log(`Vận tốc ${ vehicle.stop()} km/h`);
