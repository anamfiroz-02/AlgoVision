'use strict';

// ========================================
// ALGORITHM INFORMATION
// ========================================

const INFO = {

    bubble: [
        'Bubble Sort',
        'O(n)',
        'O(n²)',
        'O(n²)',
        'O(1)',
        'Repeatedly compares adjacent values and swaps them if necessary.'
    ],

    selection: [
        'Selection Sort',
        'O(n²)',
        'O(n²)',
        'O(n²)',
        'O(1)',
        'Finds the smallest remaining value and moves it into its final position.'
    ],

    insertion: [
        'Insertion Sort',
        'O(n)',
        'O(n²)',
        'O(n²)',
        'O(1)',
        'Inserts each value into the sorted portion by shifting larger values.'
    ],

    merge: [
        'Merge Sort',
        'O(n log n)',
        'O(n log n)',
        'O(n log n)',
        'O(n)',
        'Divides the array into halves, sorts them and merges the sorted halves.'
    ],

    quick: [
        'Quick Sort',
        'O(n log n)',
        'O(n log n)',
        'O(n²)',
        'O(log n) avg / O(n) worst',
        'Partitions the array around a pivot and recursively sorts both sides.'
    ],

    linear: [
        'Linear Search',
        'O(1)',
        'O(n)',
        'O(n)',
        'O(1)',
        'Checks every element until the target is found.'
    ],

    binary: [
        'Binary Search',
        'O(1)',
        'O(log n)',
        'O(log n)',
        'O(1)',
        'Searches a sorted array by repeatedly dividing the search interval in half.'
    ]
};


// ========================================
// ARRAY VALIDATION
// ========================================

function parseArray(text) {

    const tokens = text
        .split(',')
        .map(s => s.trim());

    if (
        tokens.length > 24 ||
        tokens.some(s =>
            !/^\d+$/.test(s) ||
            Number(s) < 1 ||
            Number(s) > 100
        )
    ) {
        throw new Error(
            'Enter 1-24 comma-separated integers from 1 to 100.'
        );
    }

    return tokens.map(Number);
}

const isSorted = a =>
    a.every((v, i) =>
        i === 0 || a[i - 1] <= v
    );


// ========================================
// GENERATE ALGORITHM ANIMATION FRAMES
// ========================================

function generateFrames(input, algorithm, target) {

    if (!Object.hasOwn(INFO, algorithm)) {
        throw new Error('Unknown algorithm.');
    }

    if (algorithm === 'binary' && !isSorted(input)) {
        throw new Error(
            'Binary Search requires sorted input. Use the preparation button.'
        );
    }

    const a = [...input];
    const frames = [];

    let comparisons = 0;
    let swaps = 0;
    let writes = 0;
    let found = -1;

    function snapshot(message, active = [], done = []) {

        frames.push({
            a: [...a],
            active: [...active],
            done: [...done],
            message,
            comparisons,
            swaps,
            writes,
            found
        });
    }

    function compare(x, y, indices) {

        comparisons++;

        snapshot(
            `Compare ${x} and ${y}`,
            indices
        );
    }

    function swap(i, j) {

        if (i === j) return;

        [a[i], a[j]] = [a[j], a[i]];

        swaps++;
        writes += 2;

        snapshot(
            `Swap indices ${i} and ${j}`,
            [i, j]
        );
    }

    function write(i, value) {

        a[i] = value;
        writes++;

        snapshot(
            `Write ${value} at index ${i}`,
            [i]
        );
    }

    snapshot(
        'Ready. Start the animation or use Next to move one step.'
    );


// ========================================
// 1. BUBBLE SORT
// ========================================

    if (algorithm === 'bubble') {

        for (let end = a.length - 1; end > 0; end--) {

            let changed = false;

            for (let j = 0; j < end; j++) {

                compare(
                    a[j],
                    a[j + 1],
                    [j, j + 1]
                );

                if (a[j] > a[j + 1]) {

                    swap(j, j + 1);

                    changed = true;
                }
            }

            if (!changed) break;
        }
    }


// ========================================
// 2. SELECTION SORT
// ========================================

    else if (algorithm === 'selection') {

        for (let i = 0; i < a.length - 1; i++) {

            let min = i;

            for (let j = i + 1; j < a.length; j++) {

                compare(
                    a[j],
                    a[min],
                    [j, min]
                );

                if (a[j] < a[min]) {

                    min = j;
                }
            }

            swap(i, min);
        }
    }


// ========================================
// 3. INSERTION SORT
// ========================================

    else if (algorithm === 'insertion') {

        for (let i = 1; i < a.length; i++) {

            const key = a[i];

            let j = i - 1;

            while (j >= 0) {

                compare(a[j], key, [j]);

                if (a[j] <= key) break;

                write(j + 1, a[j]);

                j--;
            }

            if (j + 1 !== i) {

                write(j + 1, key);
            }
        }
    }


// ========================================
// 4. MERGE SORT
// ========================================

    else if (algorithm === 'merge') {

        function mergeSort(lo, hi) {

            if (lo >= hi) return;

            const mid =
                Math.floor((lo + hi) / 2);

            mergeSort(lo, mid);

            mergeSort(mid + 1, hi);

            const left =
                a.slice(lo, mid + 1);

            const right =
                a.slice(mid + 1, hi + 1);

            let i = 0;
            let j = 0;
            let k = lo;

            while (
                i < left.length &&
                j < right.length
            ) {

                compare(
                    left[i],
                    right[j],
                    [k]
                );

                if (left[i] <= right[j]) {

                    write(k++, left[i++]);

                } else {

                    write(k++, right[j++]);
                }
            }

            while (i < left.length) {

                write(k++, left[i++]);
            }

            while (j < right.length) {

                write(k++, right[j++]);
            }
        }

        mergeSort(0, a.length - 1);
    }


// ========================================
// 5. QUICK SORT
// ========================================

    else if (algorithm === 'quick') {

        function quickSort(lo, hi) {

            if (lo >= hi) return;

            const pivot = a[hi];

            let p = lo;

            snapshot(
                `Pivot: ${pivot}`,
                [hi]
            );

            for (let j = lo; j < hi; j++) {

                compare(
                    a[j],
                    pivot,
                    [j, hi]
                );

                if (a[j] <= pivot) {

                    swap(p, j);

                    p++;
                }
            }

            swap(p, hi);

            quickSort(lo, p - 1);

            quickSort(p + 1, hi);
        }

        quickSort(0, a.length - 1);
    }


// ========================================
// 6. LINEAR SEARCH
// ========================================

    else if (algorithm === 'linear') {

        for (let i = 0; i < a.length; i++) {

            compare(
                a[i],
                target,
                [i]
            );

            if (a[i] === target) {

                found = i;

                break;
            }
        }
    }


// ========================================
// 7. BINARY SEARCH
// ========================================

    else if (algorithm === 'binary') {

        let lo = 0;
        let hi = a.length - 1;

        while (lo <= hi) {

            const mid =
                Math.floor((lo + hi) / 2);

            compare(
                a[mid],
                target,
                [mid]
            );

            if (a[mid] === target) {

                found = mid;

                break;
            }

            if (a[mid] < target) {

                lo = mid + 1;

            } else {

                hi = mid - 1;
            }
        }
    }


// ========================================
// FINAL RESULT
// ========================================

    if (
        algorithm === 'linear' ||
        algorithm === 'binary'
    ) {

        snapshot(

            found < 0
                ? `Target ${target} not found.`
                : `Target ${target} found at index ${found} (zero-based).`,

            [],

            found < 0 ? [] : [found]
        );

    } else {

        snapshot(
            'Sorting complete! ' + a.join(', '),
            [],
            a.map((_, i) => i)
        );
    }

    return frames;
}


// ========================================
// WEBSITE INITIALIZATION
// ========================================

function init() {

    const $ = id =>
        document.getElementById(id);

    let frames = [];
    let step = 0;
    let timer = null;
    let dirty = false;


// ========================================
// STOP ANIMATION
// ========================================

    function stop() {

        if (timer !== null) {

            clearTimeout(timer);
        }

        timer = null;
    }


// ========================================
// BUTTON CONTROLS
// ========================================

    function controls() {

        const ready =
            frames.length > 0 && !dirty;

        const end =
            step >= frames.length - 1;

        $('play').disabled =
            !ready || timer !== null;

        $('play').textContent =
            end
                ? 'Replay'
                : step === 0
                    ? 'Start'
                    : 'Resume';

        $('pause').disabled =
            timer === null;

        $('prev').disabled =
            !ready || step === 0;

        $('next').disabled =
            !ready || end;

        $('reset').disabled =
            !ready;

        $('timeline').disabled =
            !ready;
    }


// ========================================
// DISPLAY ARRAY BARS
// ========================================

    function render() {

        if (!frames.length) {

            controls();

            return;
        }

        const f = frames[step];

        const bars = $('bars');

        bars.replaceChildren();

        bars.setAttribute(
            'aria-label',
            'Array: ' + f.a.join(', ')
        );

        f.a.forEach((v, i) => {

            const bar =
                document.createElement('div');

            const label =
                document.createElement('span');

            bar.className =
                'bar' +
                (
                    f.done.includes(i)
                        ? ' done'
                        : f.active.includes(i)
                            ? ' active'
                            : ''
                );

            bar.style.setProperty(
                '--height',
                `${Math.max(2, v)}%`
            );

            label.textContent = v;

            bar.append(label);

            bars.append(bar);
        });

        $('status').textContent =
            f.message;

        $('progress').textContent =
            `Step ${step} / ${frames.length - 1}`;

        for (const key of [
            'comparisons',
            'swaps',
            'writes'
        ]) {

            $(key).textContent = f[key];
        }

        $('timeline').max =
            frames.length - 1;

        $('timeline').value = step;

        controls();
    }


// ========================================
// LOAD ARRAY AND ALGORITHM
// ========================================

    function load() {

        stop();

        frames = [];
        step = 0;
        dirty = false;

        const alg =
            $('algorithm').value;

        const search =
            ['linear', 'binary'].includes(alg);

        $('target-field').hidden =
            !search;

        $('prepare').hidden =
            alg !== 'binary';

        const [
            name,
            best,
            average,
            worst,
            space,
            description
        ] = INFO[alg];

        const information = {

            'algorithm-title': name,
            best,
            average,
            worst,
            space,
            description
        };

        for (const [key, value] of
            Object.entries(information)) {

            $(key).textContent = value;
        }

        $('error').hidden = true;

        try {

            const a =
                parseArray($('array').value);

            const target =
                Number($('target').value);

            if (
                search &&
                (
                    !Number.isInteger(target) ||
                    target < 1 ||
                    target > 100
                )
            ) {

                throw new Error(
                    'Enter an integer target from 1 to 100.'
                );
            }

            frames =
                generateFrames(a, alg, target);

            render();

        } catch (e) {

            $('error').textContent =
                e.message;

            $('error').hidden = false;

            $('bars').replaceChildren();

            $('bars').setAttribute(
                'aria-label',
                'No array loaded'
            );

            $('status').textContent =
                'Correct the input, then load the array.';

            $('progress').textContent =
                'Step 0 / 0';

            for (const key of [
                'comparisons',
                'swaps',
                'writes'
            ]) {

                $(key).textContent = 0;
            }

            $('timeline').max = 0;
            $('timeline').value = 0;

            controls();
        }
    }


// ========================================
// ANIMATION TIMING
// ========================================

    function tick() {

        timer = null;

        if (step < frames.length - 1) {

            step++;

            render();
        }

        if (step < frames.length - 1) {

            timer = setTimeout(
                tick,
                1100 - 100 * Number($('speed').value)
            );
        }

        controls();
    }


// ========================================
// START BUTTON
// ========================================

    $('play').onclick = () => {

        if (step === frames.length - 1) {

            step = 0;
        }

        timer = setTimeout(
            tick,
            1100 - 100 * Number($('speed').value)
        );

        render();
    };


// ========================================
// PAUSE BUTTON
// ========================================

    $('pause').onclick = () => {

        stop();

        controls();
    };


// ========================================
// PREVIOUS STEP
// ========================================

    $('prev').onclick = () => {

        stop();

        step--;

        render();
    };


// ========================================
// NEXT STEP
// ========================================

    $('next').onclick = () => {

        stop();

        step++;

        render();
    };


// ========================================
// RESET BUTTON
// ========================================

    $('reset').onclick = () => {

        stop();

        step = 0;

        render();
    };


// ========================================
// TIMELINE CONTROL
// ========================================

    $('timeline').oninput = () => {

        stop();

        step =
            Number($('timeline').value);

        render();
    };


// ========================================
// SPEED CONTROL
// ========================================

    $('speed').oninput = () => {

        $('speed-text').textContent =
            $('speed').value + ' / 10';
    };


// ========================================
// LOAD AND ALGORITHM SELECTION
// ========================================

    $('load').onclick = load;

    $('algorithm').onchange = load;

    for (const id of ['array', 'target']) {

        $(id).oninput = () => {

            stop();

            dirty = true;

            $('status').textContent =
                'Input changed. Click Load Array to apply.';

            controls();
        };
    }


// ========================================
// RANDOM ARRAY GENERATOR
// ========================================

    $('random').onclick = () => {

        const a = Array.from(

            { length: 12 },

            () => 1 + Math.floor(
                Math.random() * 100
            )
        );

        if ($('algorithm').value === 'binary') {

            a.sort((x, y) => x - y);
        }

        $('array').value = a.join(', ');

        load();
    };


// ========================================
// PREPARE SORTED ARRAY FOR BINARY SEARCH
// ========================================

    $('prepare').onclick = () => {

        try {

            $('array').value =
                parseArray($('array').value)
                .sort((x, y) => x - y)
                .join(', ');

            load();

        } catch (e) {

            load();
        }
    };

    load();
}


// ========================================
// START APPLICATION
// ========================================

if (typeof document !== 'undefined') {

    init();
}


// Export functions for automated testing

if (typeof module !== 'undefined') {

    module.exports = {
        generateFrames,
        parseArray,
        isSorted
    };
}