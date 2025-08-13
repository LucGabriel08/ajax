function Animal(nome, idade) {
    this.nome = nome;
    this.idade = idade;

    this.emitirSom = function() {
        console.log("Som de animal");
    }
    
    
    this.mostrarInfo = function() {
        console.log(`Nome: ${this.nome}, Idade: ${this.idade} anos`);
    }
}

function Cachorro(nome, idade) {
    Animal.call(this, nome, idade);

    this.raca = "Vira-lata";
    this.porte = "Grande";

    this.emitirSom = function() {
        console.log(this.nome + " diz: Au Au!");
    }

    this.morder = function() {
        console.log(this.nome + " está mordendo");
    }
    
    
    this.mostrarInfo = function() {
        console.log(`Nome: ${this.nome}, Idade: ${this.idade} anos, Raça: ${this.raca}, Porte: ${this.porte}`);
    }
}

function Gato(nome, idade) {
    Animal.call(this, nome, idade);

    this.pelo = "Dourado";
    this.vidas = 7;

    this.emitirSom = function() {
        console.log(this.nome + " diz: Miau!");
    }

    this.arranhar = function() {
        console.log(this.nome + " está arranhando a cortina");
    }
    
    
    this.mostrarInfo = function() {
        console.log(`Nome: ${this.nome}, Idade: ${this.idade} anos, Cor do pelo: ${this.pelo}, Vidas: ${this.vidas}`);
    }
}


const animal = new Animal("Genérico", 0);
const cachorro1 = new Cachorro("Dup", 7);
const gato1 = new Gato("Frajola", 7);


animal.mostrarInfo();   
cachorro1.mostrarInfo(); 
gato1.mostrarInfo();    

animal.emitirSom();   
cachorro1.emitirSom(); 
gato1.emitirSom();     
cachorro1.morder(); 
gato1.arranhar();