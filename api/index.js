import lcm from './lcm.js'
export default function handler (req, res) {
const {x, y } = req.query

res.end(lcm(x,y))
}