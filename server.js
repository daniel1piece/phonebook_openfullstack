import express from 'express'
import morgan from 'morgan'
import cors from 'cors';
const app = express()

app.use(express.json())
app.use(cors("*"))
app.use(express.static('dist'));

morgan.token('body', function (req, res) { return JSON.stringify(req.body)})

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

let persons = 
    [
        { 
          "id": "1",
          "name": "Arto Hellas", 
          "number": "040-123456"
        },
        { 
          "id": "2",
          "name": "Ada Lovelace", 
          "number": "39-44-5323523"
        },
        { 
          "id": "3",
          "name": "Dan Abramov", 
          "number": "12-43-234345"
        },
        { 
          "id": "4",
          "name": "Mary Poppendieck", 
          "number": "39-23-6423122"
        }, {
            "id": "5",
            "name":"Marlon Pena",
            "number":"+50371254328"
        }
    ]

app.get("/api/persons", (request, response) => {
    response.json(persons)
})

app.get("/info", (request, response) => {
    response.send(
                  `<p>Phonebook has info for ${persons.length} people</p>
                   <p>${new Date()}</p>`
                )
})

app.get("/api/persons/:id", (request, response) => {
    const id = request.params.id
    const person = persons.find(person => person.id === id)
    // console.log(person)
    if (person) {
        response.json(person)
    } else {
        // Sending a peronalized error message to the client
        response.statusMessage = 'this resource is not accessible at this moment. Please contact the system administrator.'
        response.status(404).end()
    }
    
})

app.delete("/api/persons/:id", async (request, response) => {
    const id = request.params.id  
    const found = persons.find(person => person.id === id)   
    if (found) {
        persons = persons.filter(person  => person.id !== id)
        response.json(persons)
    } else {
        response.status(404).end()
    }
    
})

const generateId = () => {
    return Number.parseInt(Math.random() * 1000000000)
}

app.post("/api/persons", async (request, response) => {

    const body = request.body
    const repeatedName = persons.find(person => person.name === body.name)
   
    // console.log(body)
    if (!body.name || !body.number) {
        return response.status(400).json({
            error:'There is missing info.'
        })
    }

    if(repeatedName) {
        return response.status(409).json({
            error:'name must be unique'
        })
    }

    const person = 
    {
        id:generateId(),
        name:body.name,
        number:body.number
    }

    persons = persons.concat(person)

    response.json(person)

    // console.log(request.header)

})

// Here we are running the server and 
// the server is litening on port 3001
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    
})