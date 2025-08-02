function groupAnagramArrays(inputArrays) {
    let flatArray = inputArrays.flat(); 
    let map = new Map();

    for (let word of flatArray) {
        let sorted = word.split('').sort().join('');

        if (!map.has(sorted)) {
            map.set(sorted, []);
        }

        map.get(sorted).push(word);
    }

    return Array.from(map.values());
}


const input = [["eat", "tea"], ["tan", "ate"], ["nat", "bat"]];
const result = groupAnagramArrays(input);
console.log(result);
