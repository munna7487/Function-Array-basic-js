const employe=[
   { name:'munna',destinaton:'content-writer',salary:23000},
   { name:'sakib',destinaton:'compurt',salary:44000},
   { name:'akib',destinaton:'busimess',salary:55000},
   { name:'rana',destinaton:'sailor',salary:99000}
]
//console.log(employe);
//console.log(employe[0]);
//console.log(employe[1].salary)
employe[0].salary=10000;


console.log(employe[1].salary);
for( const def of employe)
{
    console.log(def.salary," ==",def.destinaton);
}