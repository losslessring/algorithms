const unsorted = [2,5,1,0,9,5,2,0,6,8,3,4,5,7]


function numMin(numbers){
    const initialMin = numbers[0]

    return numbers.reduce((min, cur) => {
        
        if (cur <= min){
          return cur
        } else {
            return min
        }
    }, initialMin)
} 

function numSort(numbers, sorted = []){
    
    if (numbers.length === 0){
        return sorted
    }
    
    let unprocessed = []
    const min = numMin(numbers)
        
        numbers.forEach((num, index) => {
            
            if (num === min){
              sorted.push(num)
       
            } else {
                unprocessed.push(numbers[index])
            }
        })
        
    return numSort(unprocessed, sorted)

} 


console.log(numMin(unsorted))
const sortedResult = numSort(unsorted)

console.log(sortedResult)

const expected =   [0,0,1,2,2,3,4,5,5,5,6,7,8,9]


function compareArrays(arr1, arr2){
    arr1.forEach( (element, index) => {
        if(element === arr2[index]) {
            return
        } else {
            throw new Error(`Elements does not match at index ${index}. Expected ${element}, but got ${arr2[index]}.`)
        }
        
    })
    return true
}

console.log(compareArrays(expected, sortedResult))