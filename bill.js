// bill.js - split the bill between friends
const bill = "102";
console.log(Number(bill));
const friends = 5;
console.log(friends % 2);
const wallet = 22;
const leftover = bill % friends;
console.log(bill % friends);
console.log(`bill splitted per friend: ${(bill - leftover) / friends}`); 
console.log(`bill per friend , ${bill / friends}`);
console.log(wallet===bill/friends);
console.log(`each friend pays , ${wallet >= 21 && friends >= 5 }`);
console.log(Number("ten"));
// NaN - because "ten" is not a number it's written in words and not in numbers so it will return NaN
