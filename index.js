let isLeapYear = y => {
    if(y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)){
        return true;
    }
    return false;
}

console.log(4, isLeapYear(4));
console.log(14, isLeapYear(14));
console.log(220, isLeapYear(220));
console.log(2000, isLeapYear(2000));
console.log(2025, isLeapYear(2025));
console.log(2024, isLeapYear(2024));
console.log(2100, isLeapYear(2100));