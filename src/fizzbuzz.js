//
let numbersFB = [];

export function fizzbuzz(){
  //tu código va aqui
  for (let i = 1; i <= 100; i++) {
    console.log(i);

    if(i % 3 ===0 && i % 5 === 0){
      numbersFB.push('FizzBuzz');
    } 
    
    else if(i % 3 === 0){
      numbersFB.push('Fizz');
    }
    
    else if(i % 5 === 0){
      numbersFB.push('Buzz');
    }
    
    else {
      numbersFB.push(i);

    }
    //if -> si el numero es multiplo de 3. guardar FIZZ en numbersFB
    //if -> si el numero es multiplo de 5. guardar BUZZ en numbersFB
    //if -> si el numero es multiplo de 3 y 5. guardar FIZZBUZZ en numbersFB
    //ELSE -> guardar i en numbersFB
  }
 
  for(let i = 0; i <= numbersFB.length; i++){
    console.log(numbersFB[i]);
  }
  
}

fizzbuzz();