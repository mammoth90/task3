export default function gcd (a,b) {
	const bigA = BigInt(a)
	const bigB = BigInt(b)
	
	const iter = (x, y) => {
	if (y == 0) return x
	return iter(y, (x % y))
	}
	
	return iter(bigA, bigB)
}