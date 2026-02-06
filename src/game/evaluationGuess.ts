import type { LetterStatus } from './types';


export function evaluateGuess(guess: string, secret: string): LetterStatus[] {
    const result: LetterStatus[] = Array(5).fill("absent");
    const secretChars = secret.split('');
    const guessChars = guess.split('');

    const used = Array(5).fill(false);

    for(let i=0; i<5; i++) {
        if (guessChars[i] === secretChars[i]) {
            result[i] = "correct";
            used[i] = true;
        }
    }

    for(let i=0; i<5; i++) {
        if(result[i] === "correct") continue;

        const ch = guessChars[i];
        let foundIndex: number = -1;
        for(let j=0;j<5;j++) {
            if(!used[j] && secretChars[j] === ch) {
                foundIndex = j;
                break;
            }
        }

        if (foundIndex !== -1) {
            result[i] = "present";
            used[foundIndex] = true;
        } else {
            result[i] = "absent";
        }
    }

    console.log("result is ",result);

    return result;
}

