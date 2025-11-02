import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


const app = express()
app.use(express.json())

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"))
})

app.get('/canciones', (req, res) => {
    const canciones = JSON.parse(fs.readFileSync('data/repertorio.json', 'utf-8'))
    res.json(canciones)
})

app.post('/canciones', (req, res) => {
    try {
        const nuevoTema = req.body
        const canciones = JSON.parse(fs.readFileSync('data/repertorio.json', 'utf-8'))
        canciones.push(nuevoTema)
        fs.writeFileSync('data/repertorio.json', JSON.stringify(canciones))
        res.send('Se creo la cancion')
    } catch (error) {
        console.error('[error] =>', error)
    }
})

app.delete('/canciones/:id', (req, res) => {
    try {
        const id = req.params.id
        const canciones = JSON.parse(fs.readFileSync("data/repertorio.json"))
        const index = canciones.findIndex(song => song.id == id)
        canciones.splice(index, 1)
        fs.writeFileSync("data/repertorio.json", JSON.stringify(canciones))
        res.send("La canción ha sido eliminada del repertorio")
    } catch (error) {
        console.error('[error] =>', error)
    }
})

app.put('/canciones/:id', (req, res) => {
    try {
        const id = req.params.id
        const cancionActualizada = req.body
        const canciones = JSON.parse(fs.readFileSync("data/repertorio.json"))
        const index = canciones.findIndex(p => p.id == id)
        canciones[index] = cancionActualizada
        fs.writeFileSync("data/repertorio.json", JSON.stringify(canciones))
        res.send("Se ha actualizado el repertorio de manera correcta")
    } catch (error) {
        console.error('[error] =>', error)
    }
})


app.listen(3000, console.log('🔥 Server: http://localhost:3000'))