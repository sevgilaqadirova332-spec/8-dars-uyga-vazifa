// 1 - masala
// class CheckPalindrom {
//     constructor(str) {
//         this.str = str;
//     }
//    get isPalindrom() {
//         return this.str === this.str.split('').reverse().join('');
//     }
// }

// const checkPalindrom = new CheckPalindrom('olma');
// const checkPalindrom2 = new CheckPalindrom('non');
// console.log(checkPalindrom.isPalindrom);
// console.log(checkPalindrom2.isPalindrom);
// const checkPalindrom3 = new CheckPalindrom('level');
// console.log(checkPalindrom3.isPalindrom);


// 2-masala

// function bbc(num) {

// let sum = 0

// let i = 1
// let dan = ""
// while (num > 0) {

// let qoldiq = num % 2
// console.log(qoldiq);

// dan = qoldiq + dan
// num = Math.floor(num / 2)
// }
// return dan
// }

// console.log(bbc(10));


// 3-masala
// class Rectangle {
//   constructor(width, height) {
//     this.width = width;
//     this.height = height;
//   }
//   area() {
//     return this.width * this.height;
//   }
//   perimeter() {
//     return 2 * (this.width + this.height);
//   }
// }
// const rect1 = new Rectangle(5, 10)
// console.log("Maydon:", rect1.area());     
// console.log("Perimetr:", rect1.perimeter()); 

// 4-masala

// function strFunc(str) {
//   let arr = str.split("");
//   let obj = {};

//   for (const element of arr) {
//     if (obj[element]) {
//       obj[element]++;
//     } else {
//       obj[element] = 1;
//     }
//   }
//   return obj;
// }
// console.log(strFunc("sevgila"));

// 5-masala
// function isAnagram(str1, str2) {
//   const a = {};
//   const b = {};

//   for (let i = 0; i < str1.length; i++) {
//     a[str1[i]] = (a[str1[i]] || 0) + 1;
//   }

//   for (let i = 0; i < str2.length; i++) {
//     b[str2[i]] = (b[str2[i]] || 0) + 1;
//   }

//   if (Object.keys(a).length !== Object.keys(b).length) return false;

//   for (let key in a) {
//     if (a[key] !== b[key]) return false;
//   }

//   return true;
// }

// console.log(isAnagram('listen', 'silent')); 
// console.log(isAnagram('hello', 'world'));   

// 6-masala
// class Substring {
//   logestUniqueSubstring(str) {
//     str = str.split("");
//     let res = "";
//     for (let i = 0; i < str.length; i++) {
//       let wort = "";
//       for (let j = i; j < str.length; j++) {
//         if (wort.includes(str[j])) {
//           break;
//         } else {
//           wort += str[j];
//         }
//       }
//       if (res.length < wort.length) {
//         res = wort;
//       }
//     }
//     return res;
//   }
// }
// const substring = new Substring();
// console.log(substring.logestUniqueSubstring("abcabcbb"));
// console.log(substring.logestUniqueSubstring("pwwkew"));
// console.log(substring.logestUniqueSubstring("bbbb"));

// // 7-masala
// function maxSubArraySum(nums) {
//   let max = nums[0], current = nums[0];
//   for (let i = 1; i < nums.length; i++) {
//     current = Math.max(nums[i], current + nums[i]);
//     max = Math.max(max, current);
//   }
//   return max;
// }
// console.log(maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

// 8-masala
// class Findtwonum {
//   find_two_sum(arr, k){
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === k) {
//         result.push(arr[i], arr[j])
//         return result
//       }
//     }
//     }
// return "bunday qiymatlar mavjud emas"
//   }
// }
// let findtwonum = new Findtwonum();
// console.log(findtwonum.find_two_sum([1, 2, 3, 4, 5], 7));
// let findtwonum2 = new Findtwonum();
// console.log(findtwonum2.find_two_sum([1, 2, 3, 4, 5], 9));

// 9-masala

// function bbc(arr) {
//   let sum = [];
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < arr[i + 1]) {
//       sum.push(arr[i]);
//     } else {
//         sum.push(arr[i]);
//       result.push(sum);
//       sum = [];
//     }
//   }
//   let total = 0
//   for (let i = 0; i < result.length; i++) {
//    if (total < result[i].length) {
//     total = result[i].length
//    }
//   }
//   for (let i = 0; i < result.length; i++) {
//    if (result[i].length === total) {
//     result = result[i]
//    }
//   }
//   return result
// }

// console.log(bbc([1, 4, 200, 6, 7, 5, 4]));

//10-masala

// function bbc(arr) {
//   let total = {
//     positiveSum: 0,
//     negativeSum: 0,
//   };
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 0) {
//       total.positiveSum += arr[i];
//     } else {
//       total.negativeSum += arr[i];
//     }
//   }

//   return total;
// }

// console.log(bbc([1, -2, 3, -4, 5]));