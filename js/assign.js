




/*  لازم كلمه Number ف prompt علشان لو مش كدا هيجمعهم*/
////////////////5//////////////////
var score1 =Number(window.prompt('Enter score1'))
var score2 =Number(window.prompt('Enter score2')) 
var score3 =Number(window.prompt('Enter score3')) 
score =((score1+score2+score3)/3).toFixed(2);
if ((score1+score2+score3)/3 >=50) {
    console.log(`Average: ${score}, Status: Pass`);
}
else{
    console.log(`Average: ${score}, Status: fail`);
}
////////////////6//////////////////
/* ف oper نسيت ==   وكمان مكنتش اعرف ان var num واحده بس */
var numb1 =Number(window.prompt('Enter Number 1'))
var numb2 =Number(window.prompt('Enter Number 2'))
var oper =(window.prompt('operator'))
var num ;
if (oper== `+`) {num = numb1 + numb2}
else if  (oper== `*`  ){num = numb1 * numb2}
else if ( oper== `-`){num = numb1 - numb2}
else if ( oper== `/`){num = numb1 / numb2}
else{
    console.log("invaild");
}
console.log( `${numb1} ${oper} ${numb2} = ${num}`);

////////////////7////////////////// 
/* نسيت for  واتكرار واهم حاجه ال power و+ اللي جنبها  */
var num =Number(window.prompt('Enter Number'))
var power ="";
for (var i = 1; i <=10; i++) {
    power += num + " x " + i + " = "+ (num * i)+"\n";
    }
console.log(power);

////////////////11//////////////////
/* نسيت ال &&  */
var age =Number (window.prompt('Enter Age'))
var hasTicket  = window.prompt('Enter hasTicket ')
if (age<=15 && `hasTicket ="no"` ) {
    console.log(`Access granted: false`);}
    else if (age>=15 &&` hasTicket ="yes"`){
    console.log(`Access granted: true`);
    }

     ////////////////12//////////////////
     /* ال nas جنبها بيبقي = مش ;  */
    var a =Number(window.prompt('Enter A'))
    var b =Number(window.prompt('Enter B'))
    var c =Number(window.prompt('Enter C'))
    var nas = Math.max(a,b,c)
    console.log(`Largest number is: ${nas}`);
    
     ////////////////13//////////////////
     /*  */
    var hours =Number(window.prompt('Enter hours'))
    var rate =Number(window.prompt('Enter rate'))
    var Regular =hours<=40 ? hours :40;
    var Overtime =hours>40 ? hours-40:0;
    var regularPay = Regular *rate;
    var overtimePay = Overtime *rate *1.5;
    var totalPay = regularPay + overtimePay;
    console.log(`Regular: $${regularPay}, Overtime: $${overtimePay}, Total: $${totalPay}`);
    

        ////////////////14//////////////////
        /* to fixed بحطها جوه ال tol وكمان اتلغبطت ف ال<> */
    var  weight =Number(window.prompt('Enter weight'))
    var height =Number(window.prompt('Enter height'))
    var tol =weight/(height*height) 
    if (tol<=18.5) {
        console.log(` BMI: ${tol.toFixed(2)} - Underweight`);
    }
    else if (tol >=18.5 &&tol<=24.9) {
        console.log(` BMI: ${tol.toFixed(2)} - Normal weight`);
    }
    else if (tol>=25 &&tol<=29.9) {
        console.log(` BMI: ${tol.toFixed(2)} - Over weight`);
    }
    else if (tol >=30 ) {
        console.log(` BMI: ${tol.toFixed(2)} - Obese`);
    }

    ////////////////18//////////////////
    /*  نسيت ان التكرار ب for  وكمان نسيت if وعملت الشرط بتاع ال15 الاول
    علشان لو مش موجود الاول واتحط بعد الشرط 3 و5 مش هيكون موجود
     اصلا وهيختفي  وكمان خليت لو الشرط يتقسم ع 15 يطبع fzzaBuzz وهكذا   */
var name = window.prompt('Enter Name')
var output ="";
for (var  i = 1; i <=100; i++) {
    var token ;
    if ( i % 15 ===0) token = "FizzBuzz";
    else if ( i % 3 ===0) token = "Fizz";
    else if ( i % 5 ===0) token = "Buzz";
    else token = i;
output += token + ( i !==100 ? " " : "") ;
}
console.log(output);
////////////////19//////////////////
/* عملت loop جوه loop  وخليته يطبعها ب * واهم حاجه
 اخرج  token التانيه من القوس علشان دي تسيب مسافه بين كل مجموعه */
var rows = Number(window.prompt('Enter rows'));
var token="" ;
for (var  i = 1; i <=rows; i++) {
for (var j = 1; j <=i; j++) {
    token += "*";
}
    token += " ";
}  
console.log(token);