//tsc
//node TypeScript-2.ts
// NOTE: CODE HAS AN INPUT (READLINE) SECTION AND CANNOT RUN WITHOUT SAID INPUT (Wants a folder path)

// Example code to see if the TypeScript compiler is working
// let a: number = 10;
// console.log(a);
// let b: number = a + 23;
// let c: number = 2 * b;
// console.log(c);

// This (short) assignment is to compute the sizes of files (non-recursively) in a directory:

// Problem 1
// Write a function file_sizes_sync that takes a directory path and computes the sum of all file sizes in the directory 
// using SYNC api calls.
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';

function file_sizes_sync(dir: string): number {
    let totalSize = 0;
    const files: string[] = fs.readdirSync(dir);

    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stats = fs.statSync(fullPath);

        if (stats.isFile()) {
            totalSize += stats.size;
        }
    }

    return totalSize;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

let dir = "";
while (!dir.trim()) {
    dir = await rl.question("Enter Directory:");
    if (!dir.trim()) {
        console.log("Please enter a valid directory path.");
    }
}
console.log('')
rl.close();

let startTime: number = performance.now();
let bytesSum: number = file_sizes_sync(dir);
let endTime: number = performance.now();

console.log(`SYNC file sum. Total size: ${bytesSum} bytes. This took ${endTime - startTime} ms.\n`);


// Problem 2
// Write a function file_sizes_async that takes a directory path and computes the sum of all file sizes in the directory 
// using ASYNC api calls -- you may use callbacks, promises, or async/await.
async function file_sizes_async(dir: string): Promise<number> {
    let totalSize = 0;
    const files: string[] = await fs.promises.readdir(dir);

    for (const file of files) {
        try {
            const fullPath = path.join(dir, file);
            const stats = await fs.promises.stat(fullPath);

            if (stats.isFile()) {
                totalSize += stats.size;
            }
        } catch (error) {
            console.error(`Could not load file: ${file}`);
        }
    }

    return totalSize;
}

startTime = performance.now();
bytesSum = await file_sizes_async(dir);
endTime = performance.now();
console.log(`ASYNC file sum. Total size: ${bytesSum} bytes. This took ${endTime - startTime} ms.\n`);

// Problem 3
// Run these functions on a small directory (say 10 files) and report the time. Then run them on a large directory (say 1000 files) and report the time. 

/*
Benchmark Results:
10 files:
  file_sizes_sync:  0.60 ms
  file_sizes_async: 1.48 ms

1000 files:
  file_sizes_sync:  12.88 ms
  file_sizes_async: 35.77 ms
*/

// Evaluating your homework solution should generate the following function signatures and your timing results should be in a block comment with the text "Benchmark Results:
// function file_sizes_sync(path: string): number
// function file_sizes_async(path: string): number
