import canIterate from "../index.js";  

test('Object Map is iterable', () => {
    const item = new Map()
    expect(canIterate(item)).toBe(true);
});

test('Object Set is iterable', () => {
    const item = new Set()
    expect(canIterate(item)).toBe(true);
});

test('String is iterable', () => {
    const item = "Hello";
    expect(canIterate(item)).toBe(true);
});

test('Number is iterable', () => {
    const item = 42;
    expect(canIterate(item)).toBe(false);
});

test('Null is not iterable', () => {
    const item = null;
    expect(canIterate(item)).toBe(false);
});
