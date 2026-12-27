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
    it('does not add any forbidden name (including rb_* mirrors) to Object.prototype', function () {
        const added_keys = Object.getOwnPropertyNames(Object.prototype).filter((name) => !before_keys.has(name));
        const rb_keys = added_keys.filter((name) => name.startsWith('rb_'));
        expect(rb_keys.length).toBeGreaterThan(0);

        const forbidden_added = added_keys.filter((name) => FORBIDDEN_NAMES.includes(name));
        expect(forbidden_added).toEqual([]);
    });

    it('never uses the ...Object suffix on Object.prototype rb_* mirror methods', function () {
        const added_keys = Object.getOwnPropertyNames(Object.prototype).filter((name) => !before_keys.has(name));
        const rb_with_object_suffix = added_keys.filter((name) => name.startsWith('rb_') && name.includes('Object'));
        expect(rb_with_object_suffix).toEqual([]);
    });
});
