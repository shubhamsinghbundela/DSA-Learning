var reverseString = function(s) {
    let m = 0;
    let n = s.length-1;
    while(m<=n){
        console.log(m,n)
        let temp = s[n];
        console.log(temp)
        s[n] = s[m];
        s[m] = temp;
        m++;
        n--;
    }
    return s;
};

console.log(reverseString(["h","e","l","l","o"]))