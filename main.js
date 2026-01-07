// 1-masala    berilgan so'z palindrom ekanligini tekshiring

// function isPalindrome(word) {
//     let rev = "";
//     let res=word
//     for (let i = word.length-1; i >=0; i--) {
//         rev += word[i]
//     }
//     return res === rev;
// }
// console.log(isPalindrome("madam"));

// 2-masala          sonni ikkilikga o'tkazish
// function toBinary(num) {
//     let result = "";

//     while (num > 0) {
//         result = (num % ) + result;
//         num = Math.floor(num / 2);
//     }

//     return result;
// }2

// console.log(toBinary(10)); 



// 3-masala    array ichidagi 2 ta index o'rnini almashtirish

// function swapElements(arr, i, j) {
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
// }

// let arr = [1, 2, 3, 4, 5];
// swapElements(arr, 1, 3);
// console.log(arr); 



// 4-masala   berilgan string ichidagi har bir harfni chastotasini hisoblovchi function yozing.natijani object ko'rinishida qaytadi

// function charFrequency(str) {
//     let result = {};

//     for (let i = 0; i < str.length; i++) {
//         let harf = str[i];

//         if (result[harf] === undefined) {
//             result[harf] = 1;
//         } else {
//             result[harf] = result[harf] + 1;
//         }
//     }

//     return result;
// }

// console.log(charFrequency("muxlisa"));


// 5-masala ikki string anogram ekanligini aniqlovchi dasturni  yarating

// function areAnagrams(str1, str2) {
//     let sortedStr1 = str1.split('').sort().join('');
//     let sortedStr2 = str2.split('').sort().join('');    
//     return sortedStr1 === sortedStr2;
// }

// console.log(areAnagrams("listen", "silent"));
// console.log(areAnagrams("hello", "world"));


// 6-masala berilgan stringdagi har xil harfdan iborat eng uzun substringni qisqa yo'l bilan  toping

// function longestUniqueSubstring(str) {
//     let longest = "";
//     let current = "";

//     for (let i = 0; i < str.length; i++) {
//         let char = str[i];

//         if (current.includes(char)) {
//             current = current.slice(current.indexOf(char) + 1);
//         }

//         current += char;

//         if (current.length > longest.length) {
//             longest = current;
//         }
//     }

//     return longest;
// }

// console.log(longestUniqueSubstring("abcabcbb"));


// 7-masala Array ichidagi qator subarraydan eng katta yig'indi qaytaruvchi function yozing

// function maxSubArraySum(arr) {
//     let maxSum = -Infinity;  
//     let currentSum = 0;

//     for (let i = 0; i < arr.length; i++) {
//         currentSum += arr[i];

//         if (currentSum > maxSum) {
//             maxSum = currentSum;
//         }

//         if (currentSum < 0) {
//             currentSum = 0;
//         }
//     }
//     return maxSum;
// }

// console.log(maxSubArraySum([-2,1,-3,4,-1,2,1,-5,4]));
// console.log(maxSubArraySum([1,2,3,4,5]));
// console.log(maxSubArraySum([-1,-2,-3,-4]));


// 8-masala  array ichida kiritilgan yig'indiga teng bo'lgan 2 ta elementni toping

// function findPairWithSum(arr, targetSum) {
//     let seenNumbers = new Set();
//     for (let num of arr) {
//         let complement = targetSum - num;
//         if (seenNumbers.has(complement)) {
//             return [complement, num];    
//         }
//         seenNumbers.add(num);
//     }
//     return null; 
// }
// console.log(findPairWithSum([10, 15, 3, 7], 17));
// console.log(findPairWithSum([1, 2, 3, 4, 5], 9));
// console.log(findPairWithSum([1, 2, 3, 4, 5], 10));

// 9-masala array ichidagi sonlarning ketma-ketligini toping va uni qaytaring

// function findLongestConsecutiveSequence(arr) {
//     let numSet = new Set(arr);
//     let longestLength = 0;
//     let startOfLongest = null;
//     for (let num of numSet) {
//         if (!numSet.has(num - 1)) { 
//             let currentNum = num;
//             let currentLength = 1;
//             while (numSet.has(currentNum + 1)) {
//                 currentNum++;
//                 currentLength++;
//             }

//             if (currentLength > longestLength) {
//                 longestLength = currentLength;
//                 startOfLongest = num;
//             }
//         }
//     }
//     let longestSequence = [];
//     for (let i = 0; i < longestLength; i++) {


//         longestSequence.push(startOfLongest + i);
//     }
//     return longestSequence;
// }
// console.log(findLongestConsecutiveSequence([100, 4, 200, 1, 3, 2]));
// console.log(findLongestConsecutiveSequence([1, 9, 3, 10, 4, 20, 2]));
// console.log(findLongestConsecutiveSequence([36, 41, 56, 35, 44, 33, 34, 92, 43, 32, 42]));   


// 10-masala arraydagi musbat va manfiy sonlarni alohida yig'ing va natijani qaytaring

// function sumPositiveNegative(arr) {
//     let positiveSum = 0;
//     let negativeSum = 0;
//     for (let num of arr) {
//         if (num > 0) {
//             positiveSum += num;
//         } else if (num < 0) {
//             negativeSum += num;
//         }
//     }
//     return { positiveSum, negativeSum };
// }
// console.log(sumPositiveNegative([1, -2, 3, -4, 5]));
// console.log(sumPositiveNegative([-1, -2, -3, -4, -5]));
// console.log(sumPositiveNegative([10, 20, 30, -10, -20]));


// 1-masala beligan stringda qavslarni muvozanatlanganligini tekshiring

// function isBalanced(str) {
//     let stack = [];

//     for (let char of str) {
//         if (char === '(') {
//             stack.push(char);
//         } else if (char === ')') {
//             if (stack.length === 0) {
//                 return false; 
//             }
//             stack.pop();
//         }
//     }
//     return stack.length === 0;
// }

// console.log(isBalanced("[{({})}]")); 
// console.log(isBalanced("((()))")); 
// console.log(isBalanced("(()"));        
// console.log(isBalanced("())"));



// 2-masala  array echidagi eng katta va ikkinchi katta sonni toping methodlarsiz
// function findTwoLargestNumbers(arr) {
//     let max1 = -Infinity;
//     let max2 = -Infinity;
//     for (let num of arr) {
//         if (num > max1) {
//             max2 = max1;
//             max1 = num;
//         } else if (num > max2 && num !== max1) {
//             max2 = num;
//         }
//     }
//     return [max1, max2];
// }
// console.log(findTwoLargestNumbers([3, 5, 1, 8, 7]));
// console.log(findTwoLargestNumbers([10, 20, 20, 30, 40]));
// console.log(findTwoLargestNumbers([-1, -2, -3, -4]));


// 3-masala array ichidagi 2 ta sonning o'zaro eng katta kopaytmasini toping

// function maxProductOfTwo(arr) {
//     let max1 = -Infinity;
//     let max2 = -Infinity;
//     for (let num of arr) {
//         if (num > max1) {
//             max2 = max1;
//             max1 = num;
//         }
//         else if (num > max2) {
//             max2 = num;
//         }
//     }
//     return max1 * max2;
// }
// console.log(maxProductOfTwo([1, 2, 3, 4, 5]));
// console.log(maxProductOfTwo([-10, -20, 5, 6]));
// console.log(maxProductOfTwo([0, -1, -2, -3]));