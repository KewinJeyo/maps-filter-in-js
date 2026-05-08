const num=[1,2,3,4,5,6,15,16,17,18]
console.log(num)
const even=num.map(evenfn)
const odd=num.map(oddfn)

function evenfn(nums)
{
    return nums%2==0
}
console.log(even)

function oddfn(nums)
{
    return nums%2!=0
}
console.log(odd)

const g10=num.map(greater)
function greater(nums)
{
    return nums>=10
}
console.log(g10)