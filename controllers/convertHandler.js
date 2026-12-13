const GAL_TO_L = 3.78541;
const LBS_TO_KG = 0.453592;
const MI_TO_KM = 1.60934;

const UNIT_MAP = {
  gal: { returnUnit: 'L', name: 'gallons' },
  l: { returnUnit: 'gal', name: 'liters' },
  mi: { returnUnit: 'km', name: 'miles' },
  km: { returnUnit: 'mi', name: 'kilometers' },
  lbs: { returnUnit: 'kg', name: 'pounds' },
  kg: { returnUnit: 'lbs', name: 'kilograms' }
};

function parseNumberPart(numStr) {
  if (!numStr || numStr.trim() === '') {
    return 1;
  }

  const parts = numStr.split('/');
  if (parts.length > 2) {
    return null;
  }

  const validPartRegex = /^\d+(\.\d+)?$/;
  for (const part of parts) {
    if (!validPartRegex.test(part)) {
      return null;
    }
  }

  const numerator = parseFloat(parts[0]);
  if (Number.isNaN(numerator)) {
    return null;
  }

  if (parts.length === 1) {
    return numerator;
  }

  const denominator = parseFloat(parts[1]);
  if (Number.isNaN(denominator) || denominator === 0) {
    return null;
  }

  return numerator / denominator;
}

function ConvertHandler() {
  this.getNum = function (input) {
    if (typeof input !== 'string' || !input.trim()) {
      return null;
    }

    const match = input.trim().match(/[a-zA-Z]/);
    const numPart = match ? input.trim().slice(0, match.index) : input.trim();

    return parseNumberPart(numPart);
  };

  this.getUnit = function (input) {
    if (typeof input !== 'string' || !input.trim()) {
      return null;
    }

    const match = input.trim().match(/[a-zA-Z]/);
    if (!match) {
      return null;
    }

    const unitStr = input.trim().slice(match.index).toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(UNIT_MAP, unitStr)) {
      return null;
    }

    return unitStr === 'l' ? 'L' : unitStr;
  };

  this.getReturnUnit = function (initUnit) {
    if (!initUnit || typeof initUnit !== 'string') {
      return null;
    }

    const key = initUnit.toLowerCase();
    return UNIT_MAP[key] ? UNIT_MAP[key].returnUnit : null;
  };

  this.spellOutUnit = function (unit) {
    if (!unit || typeof unit !== 'string') {
      return null;
    }

    const key = unit.toLowerCase();
    return UNIT_MAP[key] ? UNIT_MAP[key].name : null;
  };

  this.convert = function (initNum, initUnit) {
    if (typeof initNum !== 'number' || Number.isNaN(initNum) || !initUnit) {
      return null;
    }

    const key = initUnit.toLowerCase();
    let result;

    switch (key) {
      case 'gal':
        result = initNum * GAL_TO_L;
        break;
      case 'l':
        result = initNum / GAL_TO_L;
        break;
      case 'lbs':
        result = initNum * LBS_TO_KG;
        break;
      case 'kg':
        result = initNum / LBS_TO_KG;
        break;
      case 'mi':
        result = initNum * MI_TO_KM;
        break;
      case 'km':
        result = initNum / MI_TO_KM;
        break;
      default:
        return null;
    }

    return Math.round(result * 1e5) / 1e5;
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    const initUnitString = this.spellOutUnit(initUnit);
    const returnUnitString = this.spellOutUnit(returnUnit);
    return `${initNum} ${initUnitString} converts to ${returnNum} ${returnUnitString}`;
  };
}

module.exports = ConvertHandler;