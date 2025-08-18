function pesquisa_binaria(lista, item){
    let esquerda = 0
    let direita = lista.length - 1
    
    while(esquerda <= direita){
        let meio = Math.floor((esquerda + direita) / 2) 
        let chute = lista[meio]
        
        if(chute == item){
            return meio;
        }else if(chute > item){
            direita = meio - 1
        }else {
            esquerda = meio + 1
        }
    }

    return null;
}

const minha_lista = [ "Alice", "Amanda", "Adriana", "Arthur", "Ana", "Beatriz", "Bernardo", "Bruno", "Breno", "Camila", 
"Carlos", "Carla", "Cíntia", "Daniel", "Diego", "Diana", "Diego", "Eduardo", "Enzo", "Elisa", 
"Érica", "Eloá", "Esther", "Fabiana", "Fábio", "Felipe", "Fernanda", "Fabrício", "Gabriel", "Gabriela", 
"Gabrielle", "Geovana", "Helena", "Hugo", "Heitor", "Henrique", "Henrique", "Heloísa", "Igor", "Ingrid", 
"Isadora", "Isaque", "Isis", "Janaína", "Jonathan", "Jorge", "Jonas", "Juliana", "Julia", "Karen", 
"Kelly", "Kelly", "Kauã", "Kevin", "Larissa", "Larissa", "Leandro", "Leila", "Leonardo", "Lucas", 
"Marcos", "Marcelo", "Mariana", "Mayara", "Melissa", "Matheus", "Nathan", "Nicole", "Natália", "Nicolas", 
"Noé", "Olivia", "Olivia", "Otávio", "Otávio", "Paulo", "Patrícia", "Patrícia", "Priscila", "Pedro", 
"Quirino", "Quentin", "Quésia", "Rafael", "Rafaela", "Renata", "Ricardo", "Rodrigo", "Sandra", 
"Sabrina", "Sabrina", "Samuel", "Sérgio", "Tatiane", "Thiago", "Thiago", "Ursula", "Úrsula", "Ulisses", 
"Ulisses", "Uriel", "Vanessa", "Vanessa", "Vinícius", "Victor", "Wesley", "Wagner", "Wallace", "William", 
"Ximena", "Ximena", "Xavier", "Xandra", "Xênia", "Yago", "Ygor", "Yasmin", "Yasmim", "Yara", 
"Zoe", "Zeno", "Zilda", "Zuleika", "Adriana", "Amanda", "Ana", "Arthur", "Beatriz", "Bruno", "Camila", 
"Carlos", "Carla", "Daniel", "Diego", "Eduardo", "Enzo", "Fabiana", "Fernanda", "Gabriel", "Helena", 
"Isaque", "Juliana", "Leonardo", "Mariana", "Nicolas", "Olivia", "Patricia", "Rafael", "Sabrina", "Thiago", 
"Vanessa", "Ximena" ]

minha_lista.sort();

console.log(pesquisa_binaria(minha_lista, "Alice"))
console.log(pesquisa_binaria(minha_lista, "Yago"))
console.log(pesquisa_binaria(minha_lista, "Nicolas"))