const pool = require('.src/config/database')
const app = require('./app')

const PORT = 3000

pool.getConnection((err, connection) => {
    if(err){
        console.error('erro ao conectar ao banco:', err)
        process.exit(1)
    }
    console.log('conectdo ao mySQL')
    connection.realese()

})

app.listen(PORT, ()=>{
    console.log('servidor rodando')
})