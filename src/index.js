export default function canIterate(item) {
    if (item === null) {
        return false
    }

    return typeof item[Symbol.iterator] === 'function';
}