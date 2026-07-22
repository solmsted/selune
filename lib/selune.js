import _Error from 'isotropic-error';
import _make from 'isotropic-make';

export default _make('Selune', {
    phase (day) {
        if (!Number.isInteger(day)) {
            throw _Error({
                details: {
                    day
                },
                message: 'day must be an integer',
                name: 'TypeError'
            });
        }

        const value = this._calculateValue(day),

            phaseIndex = this._getPhaseIndex(value);

        let phase = this._phases[phaseIndex];

        if (this._getPhaseIndex(this._calculateValue(day + 1)) === (phaseIndex + 1) % this._phases.length) {
            phase = phase.transition;
        }

        return Object.freeze({
            icon: phase.icon,
            name: phase.name,
            value
        });
    },
    get synodicPeriod () {
        return this._synodicPeriod;
    },
    _calculateValue (day) {
        let offset = day % this._synodicPeriod;

        if (offset <= 0) {
            offset += this._synodicPeriod;
        }

        return offset / this._synodicPeriod * 2 - 1;
    },
    _getPhaseIndex (value) {
        if (value <= -.5) {
            return 0;
        }

        if (value <= 0) {
            return 1;
        }

        if (value <= .5) {
            return 2;
        }

        return 3;
    },
    _init ({
        synodicPeriod = 30.4375
    } = {}) {
        if (!Number.isFinite(synodicPeriod) || synodicPeriod <= 0) {
            throw _Error({
                details: {
                    synodicPeriod
                },
                message: 'synodicPeriod must be a finite positive number',
                name: 'RangeError'
            });
        }

        this._synodicPeriod = synodicPeriod;

        return this;
    },
    _phases: [{
        icon: '🌖',
        name: 'Waning Gibbous',
        transition: {
            icon: '🌗',
            name: 'Last Quarter'
        }
    }, {
        icon: '🌘',
        name: 'Waning Crescent',
        transition: {
            icon: '🌑',
            name: 'New Moon'
        }
    }, {
        icon: '🌒',
        name: 'Waxing Crescent',
        transition: {
            icon: '🌓',
            name: 'First Quarter'
        }
    }, {
        icon: '🌔',
        name: 'Waxing Gibbous',
        transition: {
            icon: '🌕',
            name: 'Full Moon'
        }
    }]
});
