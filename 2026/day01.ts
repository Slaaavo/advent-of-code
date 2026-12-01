// Day 1: https://adventofcode.com/2026/day/1
// Input: inputs/day01.txt   Example: inputs/day01.example.txt
// Run: npm run day 1   or rerun on every save: npm run watch 1

export const expected = { part1: 186276, part2: 193050 }

export function part1(input: string) {
    const idArray = input.split('\n')
    const idSet = new Set(idArray)
    const idCountArray = new Array()
    for (const id of idSet) {
        const count = idArray.filter(id1 => id1 === id).length
        idCountArray.push({id, count})
    }
    idCountArray.sort((a, b) => {
       return b.count - a.count
    })

    return idCountArray[0].id * idCountArray[1].id * idCountArray[2].id
    
}

export function part2(input: string) {
    const idArray = input.split('\n')
    const idSet = new Set(idArray)
    const idCountArray = new Array()
    for (const id of idSet) {
        const count = idArray.filter(id1 => id1 === id).length
        idCountArray.push({id, count})
    }
    idCountArray.sort((a, b) => {
       return a.count - b.count
    })

    return idCountArray[0].id * idCountArray[1].id * idCountArray[2].id
}

// ---------------------------------------------------------------------------
// Claude's version: the same logic as part1 and part2 above, written for reading.
// ---------------------------------------------------------------------------

type CountOrder = (a: number, b: number) => number

const mostFrequentFirst: CountOrder = (a, b) => b - a
const leastFrequentFirst: CountOrder = (a, b) => a - b

export function part1claude(input: string) {
    return productOfFirstThree(input, mostFrequentFirst)
}

export function part2claude(input: string) {
    return productOfFirstThree(input, leastFrequentFirst)
}

function productOfFirstThree(input: string, order: CountOrder) {
    return [...countLines(input)]
        .sort(([, a], [, b]) => order(a, b))
        .slice(0, 3)
        .reduce((product, [id]) => product * Number(id), 1)
}

// One pass over the input. A Map keeps keys in first-seen order and sort() is
// stable, so tied ids come out in the order they first appear, like your Set.
function countLines(input: string) {
    const counts = new Map<string, number>()
    for (const line of input.split('\n')) {
        counts.set(line, (counts.get(line) ?? 0) + 1)
    }
    return counts
}
