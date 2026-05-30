// Automation Assignment 5 8172 - all OOPS concept with examples 

//interface example
interface CanFly {
    void fly();
}
// encapsulation example
class Cars {
    private String model;

    public Cars(String model) {
        this.model = model;
    }
    public String getModel() {
        return model;
    } // getter method to helping show encapsulation
}
//abstraction example
abstract class Animal {
    private String name; // encapsulation example - access specifier private

    public Animal(String name) {
        this.name = name;
    }
    public String getName() {
        return name;
    }
    abstract void sound();
    void eat() {
        System.out.println(name + "eating");
    }
}
// single inheritance
class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }
    void sound() {
        System.out.println(getName() + "bhau bhau");
    }
}
// multilevel inheritance
class Puppy extends Dog {
    public Puppy(String name) {
        super(name);
    }
    void sound() {
        System.out.println(getName() + "small bhau bhau");
    }
}
// pseudo multiple inheritance using interface
class Bird extends Animal implements CanFly {
    public Bird(String name) {
        super(name);
    }

    void sound() {
        System.out.println(getName() + "chichi");
    }

    public void fly() {
        System.out.println(getName() + "yes fly");
    }
}
// hierarchical inheritance
class Gender {
    private String gender;
    public Gender(String gender) {
        this.gender = gender;
    }
    public String getGender() {
        return gender;
    }    
}
class Male extends Gender {
    public Male() {
        super("Male");
    }
}
class Female extends Gender {
    public  Female() {
        super("Female");
    }
}
// hybrid inheritance
class Cat extends Animal {
    private Gender gender;
    public Cat(String name, Gender gender) {
        super(name);
        this.gender = gender;
    }
    void sound() {
        System.out.println(getName() + "Meow");
    }
    public void showGender() {
        System.out.println(getName() + " is " + gender.getGender());
    }
}
// compile time polymorphism
class Operations {
    public int add(int a, int b) {
        return a + b;
    }
    public double add(double a, double b) {
        return a + b;
    }
    public int add(int a, int b, int c) {
        return a + b + c;
    } // methode overloading
    public int multiply(int a, int b) {
        return a * b;
    }
}
// runtime polymorphism
class multiplying extends Operations {
    public int multiply(int a, int b) {
        return a * b + 10;
    } // methode overriding from previous class
}


public class automation_assignment_5_8172 {
    public static void main(String[] args) {
        // encapsulation example
        Cars car = new Cars("Toyota");
        System.out.println("Model= " + car.getModel());

        // abstraction and single inheritance example
        Dog dog = new Dog("Sheru");
        dog.eat();
        dog.sound();
        // multilevel inheritance example
        Puppy puppy = new Puppy("Sheru's Son");
        puppy.eat();
        puppy.sound();
        // multiple inheritance example
        Bird bird = new Bird("Chidiya");
        bird.eat();
        bird.sound();
        bird.fly();
        // hierarchical inheritance example
        Male male = new Male();
        Female female = new Female();
        System.out.println("Gender-" + male.getGender());
        System.out.println("Gender-" + female.getGender());
        // hybrid inheritance example
        Cat cat = new Cat("kitty", female);
        cat.eat();
        cat.sound();
        cat.showGender();
        // overloading example
        Operations operations = new Operations();
        System.out.println("Addition interger= " + operations.add(2, 4));
        System.out.println("Addition double= " + operations.add(5.5, 10.5));
        System.out.println("Addition three ints=" + operations.add(6, 12, 20));
        System.out.println("Multiply= " + operations.multiply(50, 134));
        // overriding example
        multiplying multiplyAdd = new multiplying();
        System.out.println("Multiply and add= " + multiplyAdd.multiply(50, 134));
    }
}