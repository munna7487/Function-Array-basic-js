const number=[1,2,3,4,5,6];
const reversed=[];
for (let i=0;i<number.length;i++)
{
    console.log(number[i])
    reversed.unshift(number[i]);
}
console.log(reversed)

for (let i=0;i<reversed.length;i++)
{
   
console.log(reversed[i])
}