const Benchmark = require('../src/ruby-nice/benchmark.js');

describe('Benchmark', function () {
    it('exposes zero rb_ aliases on Benchmark and Benchmark.Tms', function () {
        expect(Object.getOwnPropertyNames(Benchmark).filter((k) => k.startsWith('rb_'))).toEqual([]);
        expect(Object.getOwnPropertyNames(Benchmark.Tms).filter((k) => k.startsWith('rb_'))).toEqual([]);
        expect(Object.getOwnPropertyNames(Benchmark.Tms.prototype).filter((k) => k.startsWith('rb_'))).toEqual([]);
    });

    it('Benchmark.Tms matches Ruby 4.0 formatting, getters, arithmetic, and conversions', function () {
        const t = Benchmark.Tms.new(0.1, 0.2, 0.0, 0.0, 0.5, 'lbl');
        expect(t.getUtime()).toBeCloseTo(0.1);
        expect(t.getStime()).toBeCloseTo(0.2);
        expect(t.getCutime()).toBe(0);
        expect(t.getCstime()).toBe(0);
        expect(t.getReal()).toBeCloseTo(0.5);
        expect(t.getTotal()).toBeCloseTo(0.3);
        expect(t.getLabel()).toBe('lbl');
        expect(t.toS()).toBe('  0.100000   0.200000   0.300000 (  0.500000)\n');
        expect(t.toA()).toEqual(['lbl', 0.1, 0.2, 0, 0, 0.5]);
        expect(t.toH()).toEqual({ label: 'lbl', utime: 0.1, stime: 0.2, cutime: 0, cstime: 0, real: 0.5 });
        expect(t.format('%n: %10.2u %10.2y %10.2t %r\n')).toContain('lbl:');

        const t2 = t.plus(Benchmark.Tms.new(0.1, 0.1, 0, 0, 0.2));
        expect(t2.getReal()).toBeCloseTo(0.7);
        expect(t2.minus(t).getReal()).toBeCloseTo(0.2);
        expect(t.multiply(2).getReal()).toBeCloseTo(1.0);
        expect(t.divide(2).getReal()).toBeCloseTo(0.25);
        expect(t.plus(1).getUtime()).toBeCloseTo(1.1);
        expect(t.add(() => 1 + 1).getReal()).toBeGreaterThanOrEqual(0.5);
        expect(t.addBang(() => 1 + 1)).toBe(t);
    });

    it('measure(), realtime(), ms(), bm(), bmbm(), and benchmark() execute cleanly', function () {
        const m1 = Benchmark.measure(() => 1 + 1);
        expect(m1.getReal()).toBeGreaterThanOrEqual(0);
        const m2 = Benchmark.measure('work', () => 2 + 2);
        expect(m2.getLabel()).toBe('work');
        expect(Benchmark.realtime(() => 1 + 1)).toBeGreaterThanOrEqual(0);
        expect(Benchmark.ms(() => 1 + 1)).toBeGreaterThanOrEqual(0);

        const out = [];
        const bm_res = Benchmark.bm(8, (x) => {
            x.report('a:', () => 1 + 1);
            x.report(() => 2 + 2);
        }, { write: (s) => out.push(s) });
        expect(bm_res).toHaveLength(2);
        expect(out.length).toBe(2);

        const bm_silent = Benchmark.bm((x) => { x.report('s', () => 1); }, { silent: true });
        expect(bm_silent).toHaveLength(1);

        const log_spy = vi.spyOn(console, 'log').mockImplementation(() => {});
        try {
            Benchmark.bm((x) => { x.report('d', () => 1); });
            Benchmark.bmbm((x) => { x.report('d2', () => 1); });
            expect(log_spy).toHaveBeenCalled();
        } finally {
            log_spy.mockRestore();
        }

        const bmbm_out = [];
        const bmbm_res = Benchmark.bmbm(6, (x) => {
            x.report('job', () => 1 + 1);
        }, { write: (s) => bmbm_out.push(s) });
        expect(bmbm_res).toHaveLength(1);
        expect(bmbm_out.some((l) => l.startsWith('Rehearsal'))).toBe(true);

        const bmbm_silent = Benchmark.bmbm((x) => { x.report('j', () => 1); }, { silent: true });
        expect(bmbm_silent).toHaveLength(1);

        const bench_out = [];
        Benchmark.benchmark('hdr\n', 4, '%n %r\n', (x) => x.report('k', () => 1), { write: (s) => bench_out.push(s) });
        expect(bench_out[0]).toBe('hdr\n');

        expect(() => Benchmark.measure('bad')).toThrow(/^TypeError/);
        expect(() => Benchmark.realtime(null)).toThrow(/^TypeError/);
        expect(() => Benchmark.bmbm(null)).toThrow(/^TypeError/);
        expect(() => Benchmark.benchmark('', 0, null, null)).toThrow(/^TypeError/);
    });
});
