const express = require('express')
const morgan = require('morgan')
const { engine } = require('express-handlebars')
const path = require('path')
const app = express()
const port = 3000

app.use(express.static(path.join(__dirname, 'public')));

//Http logger
app.use(morgan('combined'))

//Template engine
app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: './src/resoures/views/layouts',
  partialsDir: './src/resoures/views/partials'
}))
app.engine('handlebars', engine());
app.set('view engine', 'hbs');
app.set('views', './src/resoures/views');


app.get('/', (req, res) => {
   res.render('home');
})

app.get('/news', (req, res) => {
   res.render('news');
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost/${port}`)
})