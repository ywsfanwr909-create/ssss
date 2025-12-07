
                            /*   session 17 */
    

         ////////////////////////////////////////////////////
                   /*  للالوان */ 
        var color =window.prompt("Enter op ");
    switch (color) {
        case "red":
            window.alert("stop")
            break;
        case "blue":
            window.alert("go")
            break;
        case "yellow":
            window.alert("pee")
            break;
    
        default:
            window.alert("invaild color,enter red o rgreen")
            break;
    } 

             ////////////////////////////////////////////////////
            
        var userAge="";
        if (userAge){
            console.log("yes");
        }
        else {
            console.log("no");
            
        }


        ////////////////////////////////////////////////////
    
                   /* for ب  الاسطر  تكرار  */
          /* for(start,stop,action) */
for (var counter = 1; counter <=5; counter++) {
    console.log("hi");
}
                           /*  كمان  مثال */
for (var counter = 1; counter <=100; counter+=10) {
    console.log("hi"+counter);
    
}
                ////////////////////////////////////////////////////
   /*  كام   علي  القسمه  هتقبل  واشوف  ارقام يدخل المستخدم  */
    var num =window.prompt("Enter a Number")

    for (var i=1; i<=num; i++) {
    
        if(i % 3 === 0 && i % 4===0){
            console.log(i +"divisible by 3 & 4");
            
        }
        else if ( i % 3 === 0){
    console.log(i +"divisible by 3 ");
}
    }
              ////////////////////////////////////////////////////

                  /*   لو عاوز اكرر  حاجه  ف  الhtml    */
                var blackBox=""
                for (var i = 1; i <=12; i++) {
                    console.log("Route");
                    blackBox +=' <h2 class="p-2 m-2 bg-info">Route</h2>';
                }
                    console.log(blackBox);
                    document.getElementById("demo").innerHTML=blackBox
                
                     ////////////////////////////////////////////////////
                  /*   لو عاوز اكرر  حاجه  ف  الhtml    */
                var blackBox=""
                for (var i = 1; i <=12; i++) {
                    console.log("Route");
                    if(i %2===0){
                        blackBox +=' <h2 class="p-2 m-2 bg-info">Route</h2>';
                    }else{
                        blackBox +=' <h2 class="p-2 m-2 bg-primary">Route</h2>';
                    }
                }
                    console.log(blackBox);
                    document.getElementById("demo").innerHTML=blackBox
                
                     ////////////////////////////////////////////////////
            
              /*       لو التكرار مثلا اختيارات كتيره */
                /* ملحوظه لازم احط ال الhtml ال هبا  select */
                var blackBox='';
                for (var year = 1970 ; year <=2025; year++) {
                    blackBox+='<option value="">' + year + '</option>';
                    
                }
                document.getElementById("years").innerHTML=blackBox; 

                                ////////////////////////////////////////////////////
                                /* الفرق بين for وdo وwhile */
                    for (var i = 0; i <=5; i++) {
                    console.log("for");
                        }

                        var x =1
                        while (x<=5) {
                            console.log("while");
                            x++
                        }
                        var y =1
                        do  {
                            console.log("do...");
                            y++
                        } while(y<=5)
                            ////////////////////////////////////////////////////







                                             /* session 18 */

                                    /* بدلا من var num =10 ,,,,,,, وظيفه  function */
                                function calcSum(num1,num2) {
                                var sum=num1 + num2;
                                console.log(sum);
                                
                            }
                            calcSum(12,6);


                                ////////////////////////////////////////////////////        
                    /* بخلي المستخدم يدخل اسم وسنه ومرتبه وف الاخر يجمع كل ده ف الاخر */
                            var name =window.prompt("Enter Your Name")
                            var Age =window.prompt("Enter Your Age")
                            var Salary =window.prompt("Enter Your Salary")


                            function  sayhel(username,userAge,usersalary) {
                                window.alert('Hello, I am'+ username + 'my age is'+ userAge +'and my salaray'+usersalary )
                            }
                            sayhel(name,Age,Salary)
                             ////////////////////////////////////////////////////
                                    /* object */
            /* بدلا من ان كل شويه اعمل var وهيبقو كتيرررررر اوي  ف بعمل مشروع يجمعهم كلهم */
                                            var porduct ={
                                            name:"iphone",
                                            Age:"14",
                                            price:6000,
                                            hascamera:true,
                                            res:"64mp",
                                        };
                                        
                                        console.log(porduct);
                            ////////////////////////////////////////////////////
                            /* مثال اخر ع project */
                                        var person ={
                                        firstname:'hazem',
                                        lastname:'ali',
                                        Age :12,
                                        wife:{
                                        firstname:'jana',
                                        lastname:'hazem',
                                        Age :22,
                                        son:{
                                        firstname:'adam',
                                        lastname:'moner',
                                        Age :2,
                                        }
                                        }
                                        }
                                        console.log(person);
                                        /* لو بحدد اني عاوز عمر ابنه وهكذا */
                                        console.log(person.wife.son.Age);
    


                                        /////////////////////////////////////////////////   
                                        /* لاختيار اكبر قيمه من الثلاثه */
                                            var a =Number(window.prompt('Enter A'))
                                            var b =Number(window.prompt('Enter B'))
                                            var c =Number(window.prompt('Enter C'))
                                            var nas = Math.max(a,b,c)
                                            console.log(`Largest number is: ${nas}`);
                                            


























                                        
/* var x=80

console.log(x >=10);
console.log(x !=10);
console.log(x !=80);
console.log(x =80);
console.log(x =="80");
console.log(x ==="80"); */

/* 

var num=window.prompt("Enter a number");


console.log(isNaN(num));

if (isNaN(num)){

    window.alert("invalid") ;

} else {
window.alert("valid");

if (num>0){
window.alert("+ve number");
}
else if (num<0){
    window.alert("-ve number");
}
else {
    window.alert("zero number");
}
}
 */







/* var numb =window.prompt("Enter op ");

if (numb % 2==0) {
    console.log("Even");
    
    if (numb % 4 == 0){
    console.log("Dividable 4");
    }
    else  {
    console.log("Not Dividable 4");
    }
    
}
else{
    console.log("ODD")
} */



   