/**
 * @param {string[]} words
 * @return {string[]}
 */
var commonChars = function(words) {
     let result = [];

    for (let i = 0; i < words[0].length; i++) {
        let char = words[0][i];
        let count = 0;

        for (let j = 0; j < words.length; j++) {
            if (words[j].includes(char)) {
                count++;
                words[j] = words[j].replace(char, "*");
            }
        }

        if (count === words.length) {
            result.push(char);
        }
    }

    return result;
};