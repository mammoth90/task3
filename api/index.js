import lcm from '../lcm.js'
export default function handler (req, res) {
const {x, y } = req.query
res.setHeader('Content-Type', 'text/plain')
res.end(String(lcm(x,y)))
}