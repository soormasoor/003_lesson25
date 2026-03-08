"use strict";
// Suren Aslanyan
// Leetcode - Easy - 9 Palindrome Number
function isPalindrome(str) {
  const string = String(str);
  for (let i = 0; i < Math.floor(string.length); i++) {
    if (string[i] !== string[string.length - 1 - i]) {
      return false;
    }
  }
  return true;
}
