const { Buffer } = require('buffer');

const memoryContainer = Buffer.alloc(4); // size of buffer is 4 bytes (32 bits) - It will have 4 elements and each element will contain 1 byte
// minimum value in an element can be 0 and maximum can be 255 (these are decimal values)

memoryContainer[0] = 0xf4;
memoryContainer[1] = 0x34;
memoryContainer.writeInt8(-34, 2); // preferred approach for setting negative values instead of memoryContainer[2] = -34
memoryContainer[3] = 0xff;

/** 
console.log('memoryContainer', memoryContainer);
console.log('memoryContainer[0]', memoryContainer[0]);
console.log('memoryContainer[1]', memoryContainer[1]); // returns response in decimal
console.log('memoryContainer[2]', memoryContainer.readInt8(2));
console.log('memoryContainer[3]', memoryContainer[3]);

console.log(memoryContainer.toString('hex'));
*/

/*
const buff = Buffer.from([0x48, 0x69, 0x21]);
console.log('buff', buff.toString('utf-8'));
*/

/**
const buff = Buffer.from('486921', 'hex'); // we defined our buffer values are hexadecimal and space will be automatically allocated
console.log('buff', buff.toString('utf-8'));
 */

/**
 * // set value of string to a buffer
const buff = Buffer.from('Hi!', 'utf-8');
console.log('buff', buff, buff.toString('hex'), buff.toString('utf-8'));
 */

/**
const buff = Buffer.from('D8B5', 'hex');
console.log('buff', buff.toString('utf-8'));
 */
