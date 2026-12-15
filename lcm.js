export default function lcm(x,y) {
	 const xNum = Number(x)
	 const yNum = Number(y)
	 if (isNaN(xNum) || isNaN(yNum)) return NaN
	const start = xNum > yNum ? xNum : yNum
	for (let i = start; i <= xNum * yNum; i++) {
		if ( i % xNum === 0 && i % yNum === 0) return String(i)
	}
}

