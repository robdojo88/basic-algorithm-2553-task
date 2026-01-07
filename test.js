import * as Demo1 from './problems/demo1.js';
import * as Demo2 from './problems/demo2.js';
import * as Demo3 from './problems/demo3.js';
import * as Demo4 from './problems/demo4.js';
import * as Problem1 from './problems/problem1.js';
import * as Problem2 from './problems/problem2.js';
import * as Problem3 from './problems/problem3.js';
import * as Problem4 from './problems/problem4.js';
import * as Problem5 from './problems/problem5.js';
import * as Problem6 from './problems/problem6.js';
import * as Problem7 from './problems/problem7.js';
import * as Problem8 from './problems/problem8.js';
import * as Problem9 from './problems/problem9.js';
import * as Problem10 from './problems/problem10.js';

// ================= Console Capture =================
function captureLogs(fn, args = []) {
    const logs = [];
    const original = console.log;

    console.log = (...msg) => logs.push(msg.join(' '));
    try {
        fn(...args);
    } finally {
        console.log = original;
    }

    return logs.join(' ').trim();
}

// ================= Helpers =================
function arraysEqual(a, b) {
    return (
        Array.isArray(a) &&
        Array.isArray(b) &&
        a.length === b.length &&
        a.every((v, i) => v === b[i])
    );
}

function logPass(name) {
    console.log(`✔️ PASS - ${name}`);
}

function logFail(name, actual, expected) {
    console.log(`❌ FAIL - ${name}`);
    console.log(`   Expected: ${expected}`);
    console.log(`   Actual:   ${actual}`);
}

// ================= Number Mapping =================
const numberMap = {
    '00': {
        name: 'Demo1: print1to20',
        type: 'log',
        func: Demo1.print1to20,
        expected: Array.from({ length: 20 }, (_, i) => i + 1).join(' '),
    },
    20: {
        name: 'Demo2: printOdd3to20',
        type: 'log',
        func: Demo2.printOdd3to20,
        expected: [3, 5, 7, 9, 11, 13, 15, 17, 19].join(' '),
    },
    '0000': {
        name: 'Demo3: findSum',
        type: 'return',
        func: Demo3.findSum,
        cases: [
            { input: [1, 2, 3], expected: 6 },
            { input: [1, 3, 5], expected: 9 },
            { input: [-1, 2, -3], expected: -2 },
            { input: [-2, 0, 2], expected: 0 },
        ],
    },
    '00000': {
        name: 'Demo4: findMax',
        type: 'return',
        func: Demo4.findMax,
        cases: [
            { input: [-3, 3, 5, 7], expected: 7 },
            { input: [-3, 3, 15, 7], expected: 15 },
            { input: [13, 3, 5, 7], expected: 13 },
            { input: [0, -3, -5, -7], expected: 0 },
            { input: [3], expected: 3 },
            { input: [-1, -3, -5, -7], expected: -1 },
        ],
    },
    1: {
        name: 'Problem1: printEven4to22',
        type: 'log',
        func: Problem1.printEven4to22,
        expected: [4, 6, 8, 10, 12, 14, 16, 18, 20, 22].join(' '),
    },
    2: {
        name: 'Problem2: multiplesOf7',
        type: 'log',
        func: Problem2.multiplesOf7,
        expected: [7, 14, 21, 28, 35, 42, 49, 56].join(' '),
    },
    3: {
        name: 'Problem3: countdownByFives',
        type: 'log',
        func: Problem3.countdownByFives,
        expected: [50, 45, 40, 35, 30, 25, 20, 15, 10, 5].join(' '),
    },
    4: {
        name: 'Problem4: firstPlusLength',
        type: 'log',
        func: Problem4.firstPlusLength,
        cases: [
            { input: [1, 2, 5], expected: '4' },
            { input: [3, 0, 2, 5], expected: '7' },
            { input: [-5, 0, 2, 5], expected: '-1' },
            { input: [1], expected: '2' },
        ],
    },
    5: {
        name: 'Problem5: printArray',
        type: 'log',
        func: Problem5.printArray,
        cases: [
            { input: [1, 3, 5], expected: '1 3 5' },
            { input: [-1, 3, -5], expected: '-1 3 -5' },
            { input: [1, 2, 3, 4, 5], expected: '1 2 3 4 5' },
        ],
    },
    6: {
        name: 'Problem6: printPositives',
        type: 'log',
        func: Problem6.printPositives,
        cases: [
            { input: [-1, 3, -5, 10], expected: '3 10' },
            { input: [-1, 3, -5], expected: '3' },
            { input: [-1, 10, 15], expected: '10 15' },
        ],
    },
    7: {
        name: 'Problem7: printPositiveIndex',
        type: 'log',
        func: Problem7.printPositiveIndex,
        cases: [
            { input: [1, 3, -10], expected: '0 1' },
            { input: [10, 5, -5, 15], expected: '0 1 3' },
            { input: [10, 5, 5, 15], expected: '0 1 2 3' },
        ],
    },
    8: {
        name: 'Problem8: squareVal',
        type: 'return',
        func: Problem8.squareVal,
        cases: [
            { input: [1, 3, 5], expected: [1, 9, 25] },
            { input: [1, -3], expected: [1, 9] },
            { input: [0, 2, 4], expected: [0, 4, 16] },
        ],
    },
    9: {
        name: 'Problem9: addSevenToMost',
        type: 'return',
        func: Problem9.addSevenToMost,
        cases: [
            { input: [1, 3, 5], expected: [10, 12] },
            { input: [1, 3, 5, 7], expected: [10, 12, 14] },
            { input: [5, 10, 20], expected: [17, 27] },
        ],
    },
    10: {
        name: 'Problem10: findMinMax',
        type: 'return',
        func: Problem10.findMinMax,
        cases: [
            { input: [1, 3, 5], expected: [1, 5] },
            { input: [-1, 3, 5], expected: [-1, 5] },
            { input: [-1, -3, -5], expected: [-5, -1] },
            { input: [-1, -3, 10], expected: [-3, 10] },
        ],
    },
};

// ================= Runner with Score =================
let score = 0;
const MAX_SCORE = 26 + 4; // only problems 1-10

function runByNumber(key) {
    const entry = numberMap[key];
    console.log(`\n=== ${entry.name} (${key}) ===`);

    const isProblem = Number(key) >= 1 && Number(key) <= 10;

    if (entry.type === 'log') {
        if (entry.cases) {
            entry.cases.forEach((c) => {
                const actual = captureLogs(entry.func, [c.input]);
                if (actual === c.expected) {
                    logPass(`${entry.name}(${JSON.stringify(c.input)})`);
                    if (isProblem) score++;
                } else {
                    logFail(entry.name, actual, c.expected);
                }
            });
        } else {
            const actual = captureLogs(entry.func);
            if (actual === entry.expected) {
                logPass(entry.name);
                if (isProblem) score++;
            } else {
                logFail(entry.name, actual, entry.expected);
            }
        }
    } else {
        entry.cases.forEach((c) => {
            const result = entry.func(c.input);
            const passed = Array.isArray(c.expected)
                ? arraysEqual(result, c.expected)
                : result === c.expected;

            if (passed) {
                logPass(entry.name);
                if (isProblem) score++;
            } else {
                logFail(
                    entry.name,
                    Array.isArray(result) ? JSON.stringify(result) : result,
                    Array.isArray(c.expected)
                        ? JSON.stringify(c.expected)
                        : c.expected
                );
            }
        });
    }
}

function runAll() {
    console.log('\n=========== RUNNING ALL TESTS ===========');
    Object.keys(numberMap).forEach(runByNumber);

    console.log('\n=========== FINAL SCORE ===========');

    console.log(`Score: ${score} + 4 bonus`);

    console.log(`Score: ${score + 4} / ${MAX_SCORE}`);
}

// ================= USAGE =================
runAll();
// runByNumber("00"); // example
// runByNumber(20);
