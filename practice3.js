
// let arr=[2,4,5,6,];
// function rightShift(arr){
//     let n = arr.length;
//     for(let step = 0 ; stop<2; step++){
//         let temp = arr[n-1];
//         for(let i=n-1; i >=0; i--){
//             if(arr[i=1]!= undefined){
//                 arr[i]=arr[i-1];
//             };
//             arr[0]=temp;
//         }
//         return arr;
        
//     }
   
// }


// let arr = [2,1,2,3,3,4,7];
// let newArr = [];

// for (let i = 0; i < arr.length; i++) {
//     let found = false;

//     for (let j = 0; j < newArr.length; j++) {
//         if (arr[i] === newArr[j]) {
//             found = true;
//             break;
//         }
//     }

//     if (!found) {
//         newArr.push(arr[i]);
//     }
// }

// console.log(newArr);

    
    function removeDuplicates(arr) {
      let result = [];
      for (let i = 0; i < arr.length; i++) {
        let j;
        for (j = 0; j < result.length; j++) {
          if (arr[i] === result[j]) {
            break;
          }
        }
        if (j === result.length) {
          result[result.length] = arr[i];
        }
      }
      return result;
    }

    console.log(removeDuplicates([1, 2, 2, 3, 4, 3, 5]));
