function longestString (names){
 let longestWord = '';
 let lgWordLength = longestWord.length;
 for (name of names) {
    if (let name.length > lgWordLength){
        longestWord = name;
    }
    
}
 return [longestWord, names.indexOf(longestWord)]
}
console.log(longestString (["md jahirul", "mohammad rabiul", "Shiek ripion", "maksudur rohoman attarai"]));
// output : ["maksudur rohoman attarai", 3]
