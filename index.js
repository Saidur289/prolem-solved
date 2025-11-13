// Javascript program to print
// table of a number
function printTable(n){
    for(let i = 1; i <= 10; i++ ){
        console.log(n +  " * " + i +  " = "  + n * i );
    }
}
// printTable(5)
function printTableData(n, i = 1){
    if(i === 11) return 
     console.log(n +  " * " + i +  " = "  + n * i );
     i++
    // printTableData(n,i)
}
// printTableData(2)
// o(n)
function findSum(n){
    let sum = 0;
    for(let i = 0; i <= n; i++){
        sum += i
    }
    return sum
}
// console.log(findSum(5));
// o(1)
function findSumValue(n){
    if(n === 1){
        return 1
    }
    return n + findSumValue(n - 1)
}
// console.log(findSumValue(5));
function Sum(n){
    return n * (n + 1) / 2
}
// console.log(Sum(5));
// o(n)
// console.log(performance.now());
function numberSqr(n){
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += (i * i)
        
    }
    return sum
}
// console.log(performance.now());
// console.log(numberSqr(2), "......................1");
// console.log(performance.now());
function numberSqaure(n){
    return n*(n + 1)*(2 * n + 1)/6
}
// console.log(numberSqaure(10));
let a = 2;
let b = 3;
// console.log(a, b, "before");
// let temp = a
// a=b 
// b = temp
// console.log(a, b, "after");
[a,b] = [b, a]
console.log(a, b);
