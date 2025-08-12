"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    speed;
    constructor(speed) {
        this.speed = speed;
    }
    slowDown() {
        if (this.speed <= 0) {
            return this.speed;
        }
        else {
            return --this.speed;
        }
    }
    stop() {
        return this.speed = 0;
    }
    speedUp() {
        return ++this.speed;
    }
}
let vehicle = new Vehicle(10);
console.log(`Vận tốc ${vehicle.slowDown()} km/h`);
console.log(`Vận tốc ${vehicle.speedUp()} km/h`);
console.log(`Vận tốc ${vehicle.stop()} km/h`);
