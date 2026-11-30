// Runs one day: checks your example answers, then solves your real input.
//   npm run day 1      run once
//   npm run watch 1    rerun on every save
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { pathToFileURL } from 'node:url'

type Answer = string | number | bigint | undefined | void
type Part = (input: string, isExample: boolean) => Answer
type Day = { part1: Part; part2: Part; expected?: { part1?: Answer; part2?: Answer } }

const day = Number(process.argv[2])
if (!Number.isInteger(day) || day < 1) {
    console.error('Usage: npm run day <number>, for example: npm run day 1')
    process.exit(1)
}

const nn = String(day).padStart(2, '0')
const here = import.meta.dirname
const dayFile = join(here, `day${nn}.ts`)
const inputFile = join(here, 'inputs', `day${nn}.txt`)
const exampleFile = join(here, 'inputs', `day${nn}.example.txt`)
const example2File = join(here, 'inputs', `day${nn}.example2.txt`)

createIfMissing(dayFile, template(day))
createIfMissing(inputFile, '')
createIfMissing(exampleFile, '')

const solution: Day = await import(pathToFileURL(dayFile).href)
const input = read(inputFile)
const example = read(exampleFile)
const example2 = read(example2File) || example

console.log(`\nDay ${nn}\n`)

if (example) {
    check(1, solution.part1, example, solution.expected?.part1)
    check(2, solution.part2, example2, solution.expected?.part2)
} else {
    console.log(`  example   paste it into ${show(exampleFile)}`)
}

if (input) {
    solve(1, solution.part1, input)
    solve(2, solution.part2, input)
} else {
    console.log(`  input     paste it into ${show(inputFile)}`)
}
console.log()

function check(part: number, fn: Part, text: string, expected: Answer) {
    const { answer, failed } = attempt(`example   part ${part}`, fn, text, true)
    if (failed) return
    let verdict = ''
    if (answer !== undefined && expected !== undefined) {
        verdict = String(answer) === String(expected) ? '✅' : `❌ expected ${expected}`
    } else if (answer !== undefined) {
        verdict = '(set expected.part' + part + ' to check it)'
    }
    console.log(`  example   part ${part}: ${format(answer)}  ${verdict}`)
}

function solve(part: number, fn: Part, text: string) {
    const start = performance.now()
    const { answer, failed } = attempt(`input     part ${part}`, fn, text, false)
    if (failed) return
    const ms = (performance.now() - start).toFixed(1)
    console.log(`  input     part ${part}: ${format(answer)}  (${ms} ms)`)
}

function attempt(label: string, fn: Part, text: string, isExample: boolean) {
    try {
        return { answer: fn(text, isExample) ?? undefined, failed: false }
    } catch (error) {
        console.log(`  ${label}: 💥 threw an error`)
        console.error(error)
        return { answer: undefined, failed: true }
    }
}

function format(answer: Answer) {
    return answer === undefined ? '–' : String(answer)
}

// Keeps leading and trailing spaces (some puzzles align columns with them), drops trailing newlines.
function read(path: string) {
    return existsSync(path) ? readFileSync(path, 'utf-8').replace(/\n+$/, '') : ''
}

function createIfMissing(path: string, content: string) {
    if (existsSync(path)) return
    mkdirSync(join(path, '..'), { recursive: true })
    writeFileSync(path, content)
}

function show(path: string) {
    return relative(process.cwd(), path)
}

function template(day: number) {
    const nn = String(day).padStart(2, '0')
    return `// Day ${day}: https://adventofcode.com/2026/day/${day}
// Input: inputs/day${nn}.txt   Example: inputs/day${nn}.example.txt
// Run: npm run day ${day}   or rerun on every save: npm run watch ${day}

export const expected = { part1: undefined, part2: undefined }

export function part1(input: string) {
    const lines = input.split('\\n')
}

export function part2(input: string) {
    const lines = input.split('\\n')
}
`
}
