// Day 4: https://adventofcode.com/2026/day/4
// Input: inputs/day04.txt   Example: inputs/day04.example.txt
// Run: npm run day 4   or rerun on every save: npm run watch 4

export const expected = { part1: 16, part2: 16 }

const WILDCARD = '?'

function isInstructionsMatch(instructions: string, barCode: string) {
    const barCodeLength = barCode.length
    const instructionsLength = instructions.length
    for (let i = 0; i < instructionsLength; i++) {
        let instruction = instructions[i]
        let match = true
        for (let j = i + instructionsLength; j < barCodeLength; j += instructionsLength) {
            if (barCode[j] === WILDCARD) {
                continue
            } else if (instruction === WILDCARD) {
                instruction = barCode[j]
                continue
            } else if (instruction !== barCode[j]) {
                match = false
                break
            }
        }
        if (!match) {
            return false
        }
    }
    return true
}
    


export function part1(input: string) {
    const barCodes = input.split('\n')
    let fewestInstructions = 0
    for (const code of barCodes) {
        for (let i = 0; i < code.length; i++) {
            const shortestSequence = code.substring(0, i + 1)
            if (isInstructionsMatch(shortestSequence, code)) {
                fewestInstructions += shortestSequence.length
                break
            }
        }
    }
    return fewestInstructions
}

export function part2(input: string) {
    const barCode = input.replaceAll('\n', '')
    for (let i = 0; i < barCode.length; i++) {
        const shortestSequence = barCode.substring(0, i + 1)
        if (isInstructionsMatch(shortestSequence, barCode)) {
            return shortestSequence.length
        }
    }
}

// ---------------------------------------------------------------------------
// Claude's version: the same logic as part1 and part2 above, written for reading.
// ---------------------------------------------------------------------------

export function part1claude(input: string) {
    return input.split('\n')
        .map(fewestInstructions)
        .reduce((total, count) => total + count, 0)
}

// Part 2 treats the whole input as one long bar code.
export function part2claude(input: string) {
    return fewestInstructions(input.replaceAll('\n', ''))
}

// The shortest instruction list that, repeated over and over, fits the whole bar code.
// The bar code itself always fits, so that is the fallback.
function fewestInstructions(barCode: string) {
    for (let count = 1; count < barCode.length; count++) {
        if (fitsRepeating(count, barCode)) return count
    }
    return barCode.length
}

// With `count` instructions, instruction n prints positions n, n + count, n + 2 * count, ...
// All the known colours at those positions must be the same. A wildcard fits anything.
// Checking one instruction at a time stops at the first clash, so wrong lengths fail fast.
function fitsRepeating(count: number, barCode: string) {
    for (let n = 0; n < count; n++) {
        let colour = WILDCARD
        for (let position = n; position < barCode.length; position += count) {
            const here = barCode[position]
            if (here === WILDCARD) continue
            if (colour === WILDCARD) colour = here
            else if (here !== colour) return false
        }
    }
    return true
}
