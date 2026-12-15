import lcm from './lcm.js'
const testCases = [
  [4, 6, '12'],
  ['4', '6', '12'],
  [12, 18, '36'],
  [7, 13, '91'],
  [8, 9, '72'],
  [5, 25, '25'],
  [25, 5, '25'],
  [16, 16, '16'],
  [1, 15, '15'],
  [999, 1000, '999000'],
]

const nanCases = [
['test1', 'test2'],
[1, 't2'],
['qw', 90],
]
test.each(testCases)('lcm(%i, %i) = %i', (a,b,expected) => {
	expect(lcm(a,b)).toBe(expected)
})

test.each(nanCases)('lcm Nan case', (a,b) => {
	expect(lcm(a,b)).toBeNaN()
})