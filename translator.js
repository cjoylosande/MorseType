import { morseMap } from "./morse_code.js";


export function interpreter(sequence){
    let characterstrings = [];
    let tempString = ''

    sequence.forEach(element => {
        if(element!= '/'){
            tempString = tempString + element
        } else {
            characterstrings.push(tempString);
            tempString = ''
        }
    });

    let finalString = ''
    characterstrings.forEach(element => {
        let decoded = decodeToCharacter(element) + " ";
        finalString = finalString + decoded
    });
    return finalString;
}

function decodeToCharacter(morseCode){
    for (const [char, code] of Object.entries(morseMap)) {
        if (code === morseCode) {
        return char; // found match
        }
    }
    return "[NOT_FOUND]"; // if not found
}