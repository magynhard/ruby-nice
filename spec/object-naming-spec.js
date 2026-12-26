const before_keys = new Set(Object.getOwnPropertyNames(Object.prototype));

const FORBIDDEN_NAMES = [
    'then', 'catch', 'finally', 'get', 'set', 'has', 'delete', 'clear', 'add',
    'size', 'length', 'count', 'keys', 'values', 'entries', 'forEach', 'each',
    'map', 'filter', 'find', 'select', 'reject', 'toJSON', 'toString', 'valueOf',
    'constructor', 'next', 'done', 'value', 'on', 'emit', 'pipe', 'call', 'apply', 'bind',
];

require('../src/ruby-nice/object.js');
require('../src/ruby-nice/array.js');

describe('Object.prototype patch naming', function () {
    it('does not add any forbidden name to Object.prototype', function () {
        const added_keys = Object.getOwnPropertyNames(Object.prototype).filter((name) => !before_keys.has(name));
        const forbidden_added = added_keys.filter((name) => FORBIDDEN_NAMES.includes(name));
        expect(forbidden_added).toEqual([]);
    });
});
