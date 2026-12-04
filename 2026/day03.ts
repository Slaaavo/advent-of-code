// Day 3: https://adventofcode.com/2026/day/3
// Input: inputs/day03.txt   Example: inputs/day03.example.txt
// Run: npm run day 3   or rerun on every save: npm run watch 3

export const expected = { part1: 2, part2: 1 }

interface ITree {
    x: number
    y: number
}

interface ISquare {
    topLeftTree: ITree
    edgeLength: number
}

const treeKey = (t: ITree) => `${t.x},${t.y}`
const squareKey = (s: ISquare) => `${treeKey(s.topLeftTree)},${s.edgeLength}`

function identifySquaresOfTree(curTree: ITree, trees: Array<ITree>) {
    const xTrees = new Array<ITree>
    const yTrees = new Array<ITree>
    const otherTrees = new Array<ITree>
    const squares = new Array<ISquare>
    
    for (const tree of trees) {
        if (treeKey(tree) === treeKey(curTree)) {
            continue
        } else if (tree.x === curTree.x) {
            yTrees.push(tree)
        } else if (tree.y === curTree.y) {
            xTrees.push(tree)
        } else {
            otherTrees.push(tree)
        }
    }

    for (const tree of otherTrees) {
        const xTree = xTrees.find(t => t.x === tree.x)
        const yTree = yTrees.find(t => t.y === tree.y)
        if (!xTree || !yTree) continue

        const topLeftTree = [xTree, yTree, curTree].reduce((acc, t) => {
            if (t.x < acc.x || t.y < acc.y) return t
            return acc
        }, tree)

        const bottomRightTree = [xTree, yTree, curTree].reduce((acc, t) => {
            if (t.x > acc.x || t.y > acc.y) return t
            return acc
        }, tree)

        const xEdge = bottomRightTree.x - topLeftTree.x
        const yEdge = bottomRightTree.y - topLeftTree.y
        if (xEdge !== yEdge) continue

        squares.push({topLeftTree, edgeLength: xEdge})
    }
    return squares

}

export function part1(input: string) {
    const lines = input.split('\n')
    const trees = new Array<ITree>
    for (let y = 0; y < lines.length; y++) {
        for (let x = 0; x < lines[y].length; x++) {
            if (lines[y][x] === '#') trees.push({x, y})
        }
    }

    const squares = new Set<string>
    for (const tree of trees) {
        const curSquares = identifySquaresOfTree(tree, trees)
        for (const s of curSquares) squares.add(squareKey(s))
    }
   
    return squares.size
}
function countRotatedTrees(trees: Array<ITree>) {
    const squares = new Array<ISquare>
    for (let i = 0; i < trees.length - 3; i++) {
        const firstTree = trees[i]
        const treesCopy = trees.slice(i + 1)
        const treesToRight = treesCopy.filter(t => t.x > firstTree.x)

        while (treesToRight.length > 0) {
            const nextTree = treesToRight[0]
            const secondTreeKey = treeKey({
                y: firstTree.y + nextTree.x - firstTree.x,
                x: firstTree.x - (nextTree.y - firstTree.y)
            })
            const secondTree = treesCopy.find(tc => treeKey(tc) === secondTreeKey)
            if (!secondTree) {
                treesToRight.shift()
                continue
            }
            const lastTreeKey = treeKey({
                y: nextTree.y + nextTree.x - firstTree.x,
                x: nextTree.x - (nextTree.y - firstTree.y)
            })
            const lastTree = treesCopy.find(tc => treeKey(tc) === lastTreeKey)
            if (!lastTree) {
                treesToRight.shift()
                continue
            }

            squares.push({topLeftTree: firstTree, edgeLength: Math.sqrt(Math.pow(firstTree.x - lastTree.x, 2) + Math.pow(firstTree.y - lastTree.y, 2))})
            treesToRight.shift()
        }

    }
    return squares.length
}

export function part2(input: string) {
    const lines = input.split('\n')

    const trees = new Array<ITree>
    for (let y = 0; y < lines.length; y++) {
        for (let x = 0; x < lines[y].length; x++) {
            if (lines[y][x] === '#') trees.push({x, y})
        }
    }

    return countRotatedTrees(trees)
}

// ---------------------------------------------------------------------------
// Claude's version: the same logic as part1 and part2 above, written for reading.
// ---------------------------------------------------------------------------

type Point = { x: number, y: number }

// Part 1 is part 2 with one extra rule: the sides run straight across and down.
export function part1claude(input: string) {
    return countSquares(input, side => side.y === 0)
}

export function part2claude(input: string) {
    return countSquares(input, () => true)
}

// Each square is counted once, from its first corner in reading order.
// From that corner, one side of the square goes right (and maybe down) to the next corner.
// Turn that side a quarter turn clockwise (right becomes down) and it leads from
// the first corner to the third. The fourth corner is the next corner moved the same way.
function countSquares(input: string, sideAllowed: (side: Point) => boolean) {
    const trees = readTrees(input)
    const isTree = new Set(trees.map(pointKey))
    let squares = 0

    for (const [i, first] of trees.entries()) {
        for (const next of trees.slice(i + 1)) {
            const side = { x: next.x - first.x, y: next.y - first.y }
            // The square's other side from this corner goes left or straight down,
            // so only the side going right is used. That way each square is found once.
            if (side.x <= 0 || !sideAllowed(side)) continue

            const turned = { x: -side.y, y: side.x }
            const third = { x: first.x + turned.x, y: first.y + turned.y }
            const fourth = { x: next.x + turned.x, y: next.y + turned.y }
            if (isTree.has(pointKey(third)) && isTree.has(pointKey(fourth))) squares++
        }
    }
    return squares
}

// Trees in reading order: rows top to bottom, each row left to right.
function readTrees(input: string): Point[] {
    return input.split('\n').flatMap((row, y) =>
        [...row].flatMap((cell, x) => (cell === '#' ? [{ x, y }] : [])))
}

const pointKey = (p: Point) => `${p.x},${p.y}`
