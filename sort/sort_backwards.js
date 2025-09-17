const unsorted = [3,1,2, 9, 22, 6, 0, -1 , 27, 17, 2]

function sortAscending(sourceArray) {
    let array = [...sourceArray]
    let temp
    
    for (let cur = 0; cur < array.length; cur++){
        
        let current = array[cur]
        let next = array[cur + 1]
        
        if (next < current){
            temp = array[cur]
            array[cur] = array[cur + 1]
            array[cur + 1] = temp
            
            if(cur > 0) {
                for (let back = cur; back > 0; back--){
                    let current = array[back]
                    let prev = array[back - 1]
                    
                    if (current < prev){
                        temp = array[back]
                        array[back] = array[back - 1]
                        array[back - 1] = temp
                    }
                }
            }   
        }
    }
    return array
}
const result = sortAscending(unsorted)
console.log(result)

