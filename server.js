import express from 'express'
import cors from 'cors'
const users = []

const app = express()

app.use(
    cors({
        origin: ['http://localhost:5500', 'http://127.0.0.1:5500']
    })
)

app.use(express.json())

app.post('/signup', (req,res) => {
    const { username, email, password } = req.body
     
    const id = users.length + 1    

    const user = {
        id,
        username,
        email,
        password
    }

    users.push(user)
    res.json('Account created successfully')
}
)

app.post('/login', (req,res) => {
    const { email, password } = req.body
     
    const useremail = users.find((user) => user.email === email)

    if(useremail){
        if(useremail.password === password){
            res.json('Logged in successfully')
        }else{
            res.json('Incorrect redenials')
        }
    }else{
        res.json('Incorrect credenials')
    }
}
)

app.get('/users', (req,res) => {
    res.json(users)
})

app.listen(3000, () => {
    console.log('SERVER IS RUNNING')
})