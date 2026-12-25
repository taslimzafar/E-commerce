const express = require('express')
const app = express()
app.get('/', (_, res) => res.sendFile(__dirname + '/manage.html'))
app.listen(4188, '127.0.0.1', () =>
  console.log(
    'Open http://127.0.0.1:4188 in Chrome or Edge and select this project folder.',
  ),
)
