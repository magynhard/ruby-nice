const IPAddr = require('../src/ruby-nice/ipaddr.js');

describe('IPAddr', function () {
    it('exposes zero rb_ aliases on static and instance surfaces', function () {
        expect(Object.getOwnPropertyNames(IPAddr).filter((k) => k.startsWith('rb_'))).toEqual([]);
        expect(Object.getOwnPropertyNames(IPAddr.prototype).filter((k) => k.startsWith('rb_'))).toEqual([]);
    });

    it('matches Ruby 4.0 IPv4 CIDR, masks, predicates, reverse, and integer conversion', function () {
        const net = IPAddr.new('192.168.1.5/24');
        expect(net.toS()).toBe('192.168.1.0');
        expect(net.cidr()).toBe('192.168.1.0/24');
        expect(net.getPrefix()).toBe(24);
        expect(net.getNetmask()).toBe('255.255.255.0');
        expect(net.getWildcardMask()).toBe('0.0.0.255');
        expect(net.getFamily()).toBe('AF_INET');
        expect(net.isIpv4()).toBe(true);
        expect(net.isIpv6()).toBe(false);
        expect(net.isPrivate()).toBe(true);
        expect(net.isLoopback()).toBe(false);
        expect(net.isLinkLocal()).toBe(false);
        expect(net.isInclude('192.168.1.42')).toBe(true);
        expect(net.isInclude('192.168.2.1')).toBe(false);
        expect(net.reverse()).toBe('0.1.168.192.in-addr.arpa');
        expect(net.toI()).toBe(3232235776);
        expect(net.toString()).toBe('192.168.1.0');
        expect(net.asJson()).toBe('192.168.1.0');
        expect(net.toJson()).toBe('"192.168.1.0"');

        expect(IPAddr.new('10.0.0.1').isPrivate()).toBe(true);
        expect(IPAddr.new('172.16.0.1').isPrivate()).toBe(true);
        expect(IPAddr.new('8.8.8.8').isPrivate()).toBe(false);
        expect(IPAddr.new('127.0.0.1').isLoopback()).toBe(true);
        expect(IPAddr.new('169.254.1.1').isLinkLocal()).toBe(true);
        expect(IPAddr.new('192.168.1.5/255.255.255.0').toS()).toBe('192.168.1.0');
    });

    it('matches Ruby 4.0 IPv6, zone ids, mapped/compat, native, ntop/newNtoh, and hton', function () {
        const ip6 = IPAddr.new('2001:db8::1/64');
        expect(ip6.toS()).toBe('2001:db8::');
        expect(ip6.cidr()).toBe('2001:db8::/64');
        expect(ip6.isIpv6()).toBe(true);
        expect(ip6.getPrefix()).toBe(64);
        expect(ip6.reverse()).toBe('0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.8.b.d.0.1.0.0.2.ip6.arpa');
        expect(IPAddr.new('2001:db8::1').ip6Int()).toBe('1.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.0.8.b.d.0.1.0.0.2.ip6.int');
        expect(IPAddr.new('::1').isLoopback()).toBe(true);
        expect(IPAddr.new('fe80::1').isLinkLocal()).toBe(true);
        expect(IPAddr.new('fc00::1').isPrivate()).toBe(true);
        expect(typeof IPAddr.new('2001:db8::1').toI()).toBe('bigint');

        const zoned = IPAddr.new('fe80::1%eth0');
        expect(zoned.getZoneId()).toBe('%eth0');
        expect(zoned.toS()).toBe('fe80::1%eth0');
        zoned.setZoneId('en0');
        expect(zoned.getZoneId()).toBe('%en0');
        zoned.setZoneId(null);
        expect(zoned.getZoneId()).toBe(null);

        const mapped = IPAddr.new('192.0.2.1').ipv4Mapped();
        expect(mapped.isIpv4Mapped()).toBe(true);
        expect(mapped.native().toS()).toBe('192.0.2.1');
        expect(IPAddr.new('::ffff:192.0.2.1').isIpv4Mapped()).toBe(true);
        expect(IPAddr.new('192.0.2.1').ipv4Compat().isIpv4Compat()).toBe(true);
        expect(IPAddr.new('192.0.2.1').native().toS()).toBe('192.0.2.1');

        expect(IPAddr.ntop(new Uint8Array([127, 0, 0, 1]))).toBe('127.0.0.1');
        expect(IPAddr.newNtoh(new Uint8Array([127, 0, 0, 1])).toS()).toBe('127.0.0.1');
        const v6_bytes = new Uint8Array([0x20, 0x01, 0x0d, 0xb8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]);
        expect(IPAddr.ntop(v6_bytes)).toBe('2001:0db8:0000:0000:0000:0000:0000:0001');
        expect(Array.from(IPAddr.new('127.0.0.1').hton())).toEqual([127, 0, 0, 1]);
        expect(IPAddr.new('2001:db8::1').toString()).toBe('2001:0db8:0000:0000:0000:0000:0000:0001');
    });

    it('supports toRange() returning RubyNice.Range, bitwise ops, mask, setPrefix, succ, and comparisons', function () {
        const range = IPAddr.new('192.168.1.0/30').toRange();
        expect(range.toA().map((ip) => ip.toS())).toEqual([
            '192.168.1.0',
            '192.168.1.1',
            '192.168.1.2',
            '192.168.1.3',
        ]);
        expect(range.isInclude(IPAddr.new('192.168.1.2'))).toBe(true);
        expect(IPAddr.new('10.0.0.1').succ().toS()).toBe('10.0.0.2');
        expect(IPAddr.new('10.0.0.5').mask(24).toS()).toBe('10.0.0.0');

        const mut = IPAddr.new('10.0.0.5');
        mut.setPrefix(0);
        expect(mut.toS()).toBe('0.0.0.0');

        expect(IPAddr.new('10.0.0.1').and(IPAddr.new('255.255.255.0')).toS()).toBe('10.0.0.0');
        expect(IPAddr.new('10.0.0.0').or(1).toS()).toBe('10.0.0.1');
        expect(IPAddr.new('255.255.255.0').not().toS()).toBe('0.0.0.255');
        expect(IPAddr.new('10.0.0.4').shiftRight(1).toS()).toBe('5.0.0.2');
        expect(IPAddr.new('0.0.0.1').shiftLeft(8).toS()).toBe('0.0.1.0');
        expect(IPAddr.new('10.0.0.1').isEqual(IPAddr.new('10.0.0.1'))).toBe(true);
        expect(IPAddr.new('10.0.0.1').isInclude('::1')).toBe(false);
        expect(IPAddr.new(167772161).toS()).toBe('10.0.0.1');
        expect(IPAddr.new(0n, 'AF_INET6').toS()).toBe('::');
        expect(IPAddr.new('10.0.0.1').compare(IPAddr.new('::1'))).toBe(-1);
        expect(IPAddr.new('10.0.0.0/24').compare(IPAddr.new('10.0.0.0/16'))).toBe(1);
        expect(IPAddr.new('2001:db8::1/ffff:ffff::').getPrefix()).toBe(32);
        expect(IPAddr.new('2001:db8:1:2:3:4:5:6').toS()).toBe('2001:db8:1:2:3:4:5:6');
        expect(() => IPAddr.new('1:2:3:4::5:6:7:8:9')).toThrow(/^ArgumentError/);
    });

    it('throws Ruby-style errors on invalid inputs', function () {
        expect(() => IPAddr.new(-1)).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new(0x100000000n, 'AF_INET')).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new(1n << 130n)).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new(null)).toThrow(/^TypeError/);
        expect(() => IPAddr.new('999.0.0.1')).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('1.2.3')).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('1.a.3.4')).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('2001::db8::1')).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('1:2:3')).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('zzzz::1')).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('1.2.3.4/99')).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('1.2.3.4', 999)).toThrow(/^ArgumentError/);
        expect(() => IPAddr.ntop('bad')).toThrow(/^TypeError/);
        expect(() => IPAddr.ntop(new Uint8Array([1, 2, 3]))).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('1.2.3.4').ip6Arpa()).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('1.2.3.4').ip6Int()).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('::1').ipv4Mapped()).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('::1').ipv4Compat()).toThrow(/^ArgumentError/);
        expect(() => IPAddr.new('1.2.3.4').compare('x')).toThrow(/^ArgumentError/);
    });
});
