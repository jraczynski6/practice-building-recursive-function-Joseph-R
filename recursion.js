function reverseString(str) {
    if (str.length === 0) {
        return str;
    }
    return str[str.length - 1] + reverseString(str.slice(0, str.length -1));
}
console.log(reverseString("hello"));
console.log(reverseString("racecar"));
console.log(reverseString("1738"));

/* step by step break down 
1. function reverseString is called with the parameter hello === reverseString("hello")
2. check base case: str.length is !=== 0, so str is not returned, 
3. get index of str.length - 1 === o
4. slice str.length - 1 === hell
5. recursive call reverseString("hell")
6. mentally set aside the o until it is time to rebuild
*/

// note: because it has to rebuild stack by stack, h comes first, thus reversing it
// the function isn’t flipping or swapping characters in place. 
// merely, deconstructiing and rebuilding layer by layer.