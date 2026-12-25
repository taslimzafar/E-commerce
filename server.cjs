const express = require('express')
const app = express()
app.use(express.static(__dirname + '/dist'))
const port = Number(process.env.PORT || 4173)
module.exports = app.listen(port, '127.0.0.1', () =>
  console.log('http://127.0.0.1:' + port),
)
