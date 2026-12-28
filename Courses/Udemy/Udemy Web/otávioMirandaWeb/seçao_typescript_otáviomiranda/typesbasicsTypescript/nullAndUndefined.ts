
// TypeScript treats `null` and `undefined` as distinct types.
//

  let y: undefined = undefined;
  let z: null = null;

  function showValue(value: number | undefined | null) {
    if (value === undefined) {
      console.log('Value is undefined');
    } else if (value === null) {
      console.log('Value is null');
    } else {
      console.log('Value is', value);
    }
  }

  showValue(undefined);
  showValue(null);
  showValue(42);



//

let x;
if (typeof x === 'undefined') x = 10; 
  console.log(x * 2);




  export function cretatePerson(
    name: string, 
    lastname?: string,
  ): {
    name: string,
    lastname?: string,
  } {
    return {
        name,
        lastname,
    }
  }

//

export function squareOf( x: any) {
  if(typeof x === 'number') {
    return x * x;

  }
}



//

const squareOfTwoNumebr = squareOf(2); // This will return 4
const squareOfTwoString = squareOf('2'); // This will not throw an error, but will return undefined

if(squareOfTwoNumebr == undefined) {
  console.log('The value is undefined');
} else {
  console.log('The value is', squareOfTwoNumebr);
}