const mongose = require('mongoose');

async function marvl(){
  try{
     await mongose.connect('mongodb://127.0.0.1:27017/mesag');
    console.log('mongodb conected');
  } catch (err){
    console.log(err);
  };
};
 module.exports = marvl;