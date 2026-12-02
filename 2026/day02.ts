// Day 2: https://adventofcode.com/2026/day/2
// Input: inputs/day02.txt   Example: inputs/day02.example.txt
// Run: npm run day 2   or rerun on every save: npm run watch 2

export const expected = { part1: 11, part2: 55 }

const SEQUENCE = 'roygbv'

export function part1(input: string) {
    const program = input.split('')
    return program.reduce((acc, tar, i) =>  {
        const pos = i === 0 ? 'r' : program[i-1]
        return acc + distanceCalculator(pos, tar)
    }, 0)
}

function distanceCalculator(position: string, target: string) {
    const sequence = SEQUENCE.split('')
    const posIndex = sequence.indexOf(position)
    const tarIndex = sequence.indexOf(target)
    const difference = tarIndex - posIndex
    const distance = tarIndex > posIndex ? difference : sequence.length + difference
    return distance
}

function getMaxDistanceLetter(letters: Set<string>, curLetter: string) {
    let maxLetter = undefined
    let maxDistance = 0
    for (const letter of letters) {
        const distance = distanceCalculator(curLetter, letter)
        if (distance > maxDistance) {
            maxDistance = distance
            maxLetter = letter
        }
    }
    if (maxLetter == null) throw new Error('max letter not defined')
    return { maxLetter, maxDistance }
}

export function part2(input: string) {
    const program = input.split('')
    const letters = new Set(program)
    let distance = 0
    let curLetter = 'r'

    while (letters.size > 0) {
        let max = getMaxDistanceLetter(letters, curLetter)
        distance += max.maxDistance + 6 * (program.filter(p => p === max.maxLetter).length - 1)
        letters.delete(max.maxLetter)
        curLetter = max.maxLetter
    }
    
    return distance
}

function countDistance(count : number, factor : number) {
    return count > 1 ? factor + (count - 1) * 6 : 0
}

// ---------------------------------------------------------------------------
// Claude's version: the same logic as part1 and part2 above, written for reading.
// ---------------------------------------------------------------------------

const RAINBOW = 'roygbv'
const START = 'r'

export function part1claude(input: string) {
    return stepsToPlay([...input])
}

// Part 2 plays the same colours in a new order: all repeats of a colour grouped
// together, and the colours in the order that makes every move as long as possible.
// Scoring that reordered program is then exactly part 1.
export function part2claude(input: string) {
    const program = [...input]
    const reordered = longestMovesOrder(new Set(program))
        .flatMap(colour => program.filter(c => c === colour))
    return stepsToPlay(reordered)
}

function stepsToPlay(program: string[]) {
    let position = START
    let steps = 0
    for (const colour of program) {
        steps += stepsAhead(position, colour)
        position = colour
    }
    return steps
}

// Steps forward around the rainbow, wrapping from v back to r.
// Moving to the colour you are already on is a full lap.
function stepsAhead(from: string, to: string) {
    const gap = RAINBOW.indexOf(to) - RAINBOW.indexOf(from)
    return gap > 0 ? gap : gap + RAINBOW.length
}

// From where you stand, always go to the colour that is farthest ahead.
function longestMovesOrder(colours: Set<string>) {
    const left = new Set(colours)
    const order: string[] = []
    let position = START
    while (left.size > 0) {
        const from = position
        const farthest = [...left].reduce((best, c) =>
            stepsAhead(from, c) > stepsAhead(from, best) ? c : best)
        order.push(farthest)
        left.delete(farthest)
        position = farthest
    }
    return order
}