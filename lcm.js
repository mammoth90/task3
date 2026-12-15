
const isNatural = n => Number.isInteger(n) && n > 0 
const isValid = n => new RegExp('^[0-9]+$').test(n)
const falsyValue = n => typeof n !== 'string' && typeof n !== 'number'
export default function lcm(x,y) {
	if (!x || !y) return "NaN"
	if (falsyValue(x)) return "NaN"
	if (falsyValue(y)) return "NaN"
	if (!isValid(x) || !isValid(y)) return "NaN"
	 const xNum = Number(x)
	 const yNum = Number(y)
	 if (!isNatural(xNum) || !isNatural(yNum)) return "NaN"
	 if (isNaN(xNum) || isNaN(yNum)) return "NaN"
	const start = xNum > yNum ? xNum : yNum
	for (let i = start; i <= xNum * yNum; i++) {
		if ( i % xNum === 0 && i % yNum === 0) return String(i)
	}
}

