import lcm from '../lcm.js'
export default function handler (req, res) {
const {x, y } = req.query

res.end(String(lcm(x,y)))
}