const numbers = [1, 2, 3, 4];
console.log(numbers); 
const doubled = numbers.map(double);
function double(num)
{
    return num=num*2;
}
console.log(doubled); 

const names=["alin","jose","perera"];
console.log(names); 
const upp=names.map(upper);
function upper(name)
{
    return name.toUpperCase();
}
console.log(upp); 

const salary=[5500,2500,6000];
console.log(salary); 
const bonus=salary.map(bon)
function bon(sal)
{
    return sal+1000;
}
console.log(bonus)

const num=[2,3,4,5];
console.log(num);
const sqr=num.map(sq)
function sq(i)
{
    return i**2;
}
console.log(sqr);


