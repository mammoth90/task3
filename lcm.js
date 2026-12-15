import gcd from './gcd.js'
const isNatural = n =>  n > 0 
const isValid = n => new RegExp('^[0-9]+$').test(n)
const falsyValue = n => typeof n !== 'string' && typeof n !== 'number'
export default function lcm(x,y) {
	if (!x || !y) return "NaN"
	if (falsyValue(x)) return "NaN"
	if (falsyValue(y)) return "NaN"
	if (!isValid(x) || !isValid(y)) return "NaN"
	 if (!isNatural(x) || !isNatural(y)) return "NaN"
	 const xNum = BigInt(x)
	 const yNum = BigInt(y)
	 if (!xNum || !yNum) return "NaN"
	
	const devider = gcd(xNum, yNum)
	return String((xNum / devider) * yNum)
}

