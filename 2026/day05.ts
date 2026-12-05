// Day 5: https://adventofcode.com/2026/day/5
// Input: inputs/day05.txt   Example: inputs/day05.example.txt
// Run: npm run day 5   or rerun on every save: npm run watch 5

export const expected = { part1: 4268, part2: 35332647 }

const OCT = 'oct'
const SWAP = '->'
const BKSP = 'bksp'
const MUL = '*'
const DIV = '/'

function preventOverflow(input: string, result: string): string {
    return result.length > 4 ? input : result
}
function operate(input: string, operator: string): string {
    if (operator.includes(OCT)) {
        return preventOverflow(input, parseInt(input).toString(8))
    } else if (operator.includes(BKSP)) {
        return preventOverflow(input, input.length === 1 ? '0' : input.substring(0, input.length - 1))
    } else if (operator.includes(SWAP)) {
        const [from, to] = operator.slice(1, -1).split(SWAP)
        return preventOverflow(input, parseInt(input.replaceAll(from, to)).toString())
    } else if (operator.includes(MUL)) {
        return preventOverflow(input, (parseInt(input) * parseInt(operator.slice(2, -1))).toString())
    } else if (operator.includes(DIV)) {
        return preventOverflow(input, Math.floor(parseInt(input) / parseInt(operator.slice(2, -1))).toString())
    } else {
        return preventOverflow(input, input === '0' ? operator.slice(1, -1) : input + operator.slice(1, -1))
    }
}

function findCombinations(operators: string[], maxDepth?: number): string[] {
    const results = new Set<string>('0')
    const queue = ['0']
    let depth = 1
    let depthLength = 0
    while (queue.length > 0 && (!maxDepth || depth <= maxDepth)) {
        const depthLength = queue.length
        for (let i = 0; i < depthLength; i++) {
            const display = queue.shift()!
            for (const operator of operators) {
                const result = operate(display, operator)
                if (results.has(result)) continue
                results.add(result)
                queue.push(result)
            }
        }
        depth++
    }

    return [...results]
}


export function part1(input: string) {
    const operators = input.trim().split(/\s+/)
    return findCombinations(operators, 3).reduce((acc, display) => {
        return acc + parseInt(display)
    }, 0)

}

export function part2(input: string) {
    const operators = input.trim().split(/\s+/)
    return findCombinations(operators   ).reduce((acc, display) => {
        return acc + parseInt(display)
    }, 0)
}
