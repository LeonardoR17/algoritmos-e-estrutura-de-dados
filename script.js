const binarySearch = (arr, item) => {
    let esquerda = 0
    let direita = arr.length - 1;

    while(esquerda <= direita){
    const mid = Math.floor((esquerda + direita) / 2)
    const chute = arr[mid]
    if(chute == item){
        return mid
    }else if(chute < item){
        esquerda = mid + 1
    }else{
        direita = mid - 1
    }
    
}
    return null
}

const list = [1, 3, 5, 7, 9];

console.log(binarySearch(list, 3));
console.log(binarySearch(list, -1));
