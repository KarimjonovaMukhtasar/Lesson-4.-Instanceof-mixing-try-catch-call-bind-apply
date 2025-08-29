/*
LEETCODE PROBLEM 2942. FIND WORDS CONTAINING CHARACTERS ...
You are given a 0-indexed array of strings words and a character x.
Return an array of indices representing the words that contain the character x.
Note that the returned array may be in any order.
Example 1:
Input: words = ["leet","code"], x = "e"
Output: [0,1]
Explanation: "e" occurs in both words: "leet", and "code". Hence, we return indices 0 and 1.
Example 2:
Input: words = ["abc","bcd","aaaa","cbc"], x = "a"
Output: [0,2]
Explanation: "a" occurs in "abc", and "aaaa". Hence, we return indices 0 and 2.
Example 3:
Input: words = ["abc","bcd","aaaa","cbc"], x = "z"
Output: []
Explanation: "z" does not occur in any of the words. Hence, we return an empty array.
Constraints:
1 <= words.length <= 50
1 <= words[i].length <= 50
x is a lowercase English letter.
words[i] consists only of lowercase English letters.
*/
function findChar(arr,x){
    let res = arr.reduce((acc, value, index) => {
            if(value.includes(x)){
                acc.push(index)
            }
            return acc
}, [])
    console.log(res)
}
let words1 = ["leet","code"], x = "e"
findChar(words1,x)
let words2 = ["abc","bcd","aaaa","cbc"], x2 = "a"
findChar(words2,x2)
let words3 = ["abc","bcd","aaaa","cbc"], x3 = "z"
findChar(words3, x3)


