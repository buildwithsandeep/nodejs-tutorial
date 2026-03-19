const express = require('express');
const router = express.Router();
const Person = require('../models/Person');

//post route to add person
router.post('/',  async(req,res) =>{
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
router.get('/', async(req,res) => {
 try {
   const data = await Person.find();
   console.log('data fatched');
   res.status(200).json(data);
   
 } catch (error) {
  console.log(error);
  res.status(500).json({Error: 'Internal Server Error'});
  
  
 }

})

router.get('/:workType', async(req,res) => {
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

module.exports = router;


