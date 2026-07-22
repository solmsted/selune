import _chai from 'isotropic-dev-dependencies/lib/chai.js';
import _Error from 'isotropic-error';
import _Selune from '../lib/selune.js';
import _test from 'node:test';

_test.describe('Selune', () => {
    _test.it('should construct Selune objects', () => {
        _chai.expect(_Selune).to.be.a('function');
        _chai.expect(_Selune).to.have.property('name', 'Selune');

        const selune = new _Selune();

        _chai.expect(selune).to.be.an.instanceOf(_Selune);
        _chai.expect(selune).to.be.a('Selune');
        _chai.expect(selune).to.have.property('synodicPeriod');
    });

    _test.it('should be a Selune object factory', () => {
        const selune = _Selune();

        _chai.expect(selune).to.be.an.instanceOf(_Selune);
        _chai.expect(selune).to.have.property('synodicPeriod');
    });

    _test.it('should default the synodic period to 30.4375', () => {
        _chai.expect(_Selune()).to.have.property('synodicPeriod', 30.4375);
        _chai.expect(_Selune({})).to.have.property('synodicPeriod', 30.4375);
        _chai.expect(_Selune({
            synodicPeriod: void null
        })).to.have.property('synodicPeriod', 30.4375);
    });

    _test.it('should accept a custom synodic period', () => {
        _chai.expect(_Selune({
            synodicPeriod: 8
        })).to.have.property('synodicPeriod', 8);

        _chai.expect(_Selune({
            synodicPeriod: 29.530588853
        })).to.have.property('synodicPeriod', 29.530588853);
    });

    _test.it('should place a full moon on day zero', () => {
        _chai.expect(_Selune().phase(0)).to.deep.equal({
            icon: '🌕',
            name: 'Full Moon',
            value: 1
        });
    });

    _test.it('should identify each phase of a synodic cycle', () => {
        const selune = _Selune({
            synodicPeriod: 8
        });

        _chai.expect(selune.phase(0)).to.deep.equal({
            icon: '🌕',
            name: 'Full Moon',
            value: 1
        });
        _chai.expect(selune.phase(1)).to.deep.equal({
            icon: '🌖',
            name: 'Waning Gibbous',
            value: -.75
        });
        _chai.expect(selune.phase(2)).to.deep.equal({
            icon: '🌗',
            name: 'Last Quarter',
            value: -.5
        });
        _chai.expect(selune.phase(3)).to.deep.equal({
            icon: '🌘',
            name: 'Waning Crescent',
            value: -.25
        });
        _chai.expect(selune.phase(4)).to.deep.equal({
            icon: '🌑',
            name: 'New Moon',
            value: 0
        });
        _chai.expect(selune.phase(5)).to.deep.equal({
            icon: '🌒',
            name: 'Waxing Crescent',
            value: .25
        });
        _chai.expect(selune.phase(6)).to.deep.equal({
            icon: '🌓',
            name: 'First Quarter',
            value: .5
        });
        _chai.expect(selune.phase(7)).to.deep.equal({
            icon: '🌔',
            name: 'Waxing Gibbous',
            value: .75
        });
    });

    _test.it('should repeat phases every synodic cycle', () => {
        const selune = _Selune({
            synodicPeriod: 8
        });

        _chai.expect(selune.phase(8)).to.deep.equal(selune.phase(0));
        _chai.expect(selune.phase(16)).to.deep.equal(selune.phase(0));
        _chai.expect(selune.phase(13)).to.deep.equal(selune.phase(5));
    });

    _test.it('should calculate phases for negative days', () => {
        const selune = _Selune({
            synodicPeriod: 8
        });

        _chai.expect(selune.phase(-8)).to.deep.equal({
            icon: '🌕',
            name: 'Full Moon',
            value: 1
        });
        _chai.expect(selune.phase(-6)).to.deep.equal({
            icon: '🌗',
            name: 'Last Quarter',
            value: -.5
        });
        _chai.expect(selune.phase(-1)).to.deep.equal({
            icon: '🌔',
            name: 'Waxing Gibbous',
            value: .75
        });
    });

    _test.it('should identify each phase with the default synodic period', () => {
        const selune = _Selune();

        _chai.expect(selune.phase(0)).to.include({
            icon: '🌕',
            name: 'Full Moon'
        });
        _chai.expect(selune.phase(3)).to.include({
            icon: '🌖',
            name: 'Waning Gibbous'
        });
        _chai.expect(selune.phase(7)).to.include({
            icon: '🌗',
            name: 'Last Quarter'
        });
        _chai.expect(selune.phase(11)).to.include({
            icon: '🌘',
            name: 'Waning Crescent'
        });
        _chai.expect(selune.phase(15)).to.include({
            icon: '🌑',
            name: 'New Moon'
        });
        _chai.expect(selune.phase(18)).to.include({
            icon: '🌒',
            name: 'Waxing Crescent'
        });
        _chai.expect(selune.phase(22)).to.include({
            icon: '🌓',
            name: 'First Quarter'
        });
        _chai.expect(selune.phase(26)).to.include({
            icon: '🌔',
            name: 'Waxing Gibbous'
        });
    });

    _test.it('should return a frozen phase', () => {
        _chai.expect(Object.isFrozen(_Selune().phase(0))).to.be.true;
    });

    _test.it('should reject a day that is not an integer', () => {
        const selune = _Selune();

        [
            .5,
            NaN,
            Infinity,
            '5',
            null,
            void null
        ].forEach(day => {
            _chai.expect(() => {
                selune.phase(day);
            }).to.throw(_Error).with.property('name', 'TypeError');
        });
    });

    _test.it('should reject a synodic period that is not a positive number', () => {
        [
            0,
            -1,
            -30.4375,
            NaN,
            Infinity,
            '30',
            null
        ].forEach(synodicPeriod => {
            _chai.expect(() => {
                _Selune({
                    synodicPeriod
                });
            }).to.throw(_Error).with.property('name', 'RangeError');
        });
    });
});
