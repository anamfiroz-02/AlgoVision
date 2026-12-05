const assert = require('node:assert/strict');

const {
    generateFrames,
    parseArray
} = require('./script.js');

const sorts = [
    'bubble',
    'selection',
    'insertion',
    'merge',
    'quick'
];

const arrays = [
    [5, 3, 1, 4],
    [1],
    [3, 3, 1, 3],
    [1, 2, 3, 4],
    [9, 7, 5, 3, 1],
    [100, 1]
];

let seed = 17;

const rand = () =>
    (seed = (seed * 16807) % 2147483647);

for (let i = 0; i < 100; i++) {

    arrays.push(
        Array.from(
            { length: 1 + rand() % 24 },
            () => 1 + rand() % 100
        )
    );
}

for (const a of arrays) {

    const sorted =
        [...a].sort((x, y) => x - y);

    for (const alg of sorts) {

        const frames =
            generateFrames(a, alg);

        const last = frames.at(-1);

        assert.deepEqual(
            frames[0].a,
            a
        );

        assert.deepEqual(
            last.a,
            sorted
        );

        assert.equal(
            last.done.length,
            a.length
        );

        for (let i = 1; i < frames.length; i++) {

            for (const k of [
                'comparisons',
                'swaps',
                'writes'
            ]) {

                assert.ok(
                    frames[i][k] >= frames[i - 1][k]
                );
            }
        }
    }

    for (const [alg, input] of [
        ['linear', a],
        ['binary', sorted]
    ]) {

        for (const target of [
            a[0],
            a.at(-1),
            101
        ]) {

            const last =
                generateFrames(
                    input,
                    alg,
                    target
                ).at(-1);

            assert.equal(
                last.found < 0,
                !input.includes(target)
            );

            if (last.found >= 0) {

                assert.equal(
                    input[last.found],
                    target
                );
            }

            assert.deepEqual(
                last.a,
                input
            );
        }
    }
}

assert.deepEqual(
    parseArray('1, 20, 100'),
    [1, 20, 100]
);

for (const invalid of [
    '',
    '1,',
    '0,2',
    '1.5',
    '101',
    '1,,2',
    Array(25).fill('1').join(',')
]) {

    assert.throws(
        () => parseArray(invalid)
    );
}

assert.throws(
    () => generateFrames([3, 1], 'binary', 1)
);

assert.equal(
    generateFrames(
        [5, 3, 1, 4],
        'bubble'
    ).at(-1).comparisons,
    6
);

assert.equal(
    generateFrames(
        [5, 3, 1, 4],
        'bubble'
    ).at(-1).swaps,
    4
);

console.log(
    `PASS: ${arrays.length * sorts.length} sorting cases, ` +
    `${arrays.length * 6} search cases, plus parsing and counter checks.`
);