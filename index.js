const express = require('express')
const app = express()
const db = require('./db'); // Import the database connection
const bodyParser = require('body-parser');
app.use(bodyParser.json());

const Person = require('./models/Person');
const MenuItem = require('./models/MenuItem');

app.get('/', (req,res) => {
  res.send('...Welcome to our website...');
})


//post route to add person
app.post('/person',  async(req,res) =>{
  try {
    const data = req.body

    const newPerson = new Person(data);
     const response = await newPerson.save();
     console.log('data saved');
     res.status(200).json(response)
     
    
  } catch (error) {
    console.log(error);
    res.status(500).json({error:'Internal server Error'});
    
  }

})
app.get('/person', async(req,res) => {
 try {
   const data = await Person.find();
   console.log('data fatched');
   res.status(200).json(data);
   
 } catch (error) {
  console.log(error);
  res.status(500).json({Error: 'Internal Server Error'});
  
  
 }

})

//Post Method to add a MenuItem
app.post('/menu', async(req,res) => {
  try {
    const data = req.body;
    const newMenu = new MenuItem(data);
    const response = await newMenu.save();
    console.log('data saved');
    res.status(200).json(response);
    
    
  } catch (error) {
    console.log(error);
    res.status(500).json({Error: 'Internal Server Error'})
    
    
  }
})

//GET method to get the MenuItem
app.get('/menu', async(req,res)=>{
  try {
    const data = await MenuItem.find();
    console.log('data fatched');
    res.status(200).json(data);
    
  } catch (error) {
    console.log(Error);
    res.status(500).json({Error: 'Internal Server Error'})
    
    
  }
  
})

app.get('/person/:workType', async(req,res) => {
  const workType = req.params.workType;
 try {
   if(workType == 'chef' || workType == 'manager' || workType == 'waiter'){

    const response = await Person.find({work:workType});
    console.log('response fatched ');
    res.status(200).json(response);
    
  

  }else{
    res.status(404).json({error: 'Invalid work type'});
  }
  
 } catch (error) {
  console.log(error);
  res.status(500).json({error: 'Internal Server Error'});
  
  
 }
})

// import the router files

const personRoutes = require('./routes/personRoutes');
app.use('/',personRoutes)

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})





