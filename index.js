const mongoose = require('mongoose');

//connection establish
main()
.then(() => {
    console.log("connenction successful");
})

.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

//schema
const userSchema = new mongoose.Schema( {
    name : String,
    email : String,
    age : Number
});

//model class
const User = mongoose.model("User", userSchema);

//Inserting single object/document
// const user1 = new User( {
//     name : "Adam",
//     email : "adam@yahoo.in",
//     age : 18
// });

// const user2 = new User( {
//     name : "Eve",
//     email : "eve@yahoo.in",
//     age : 28
// });

// const user3 = new User( {
//     name : "Divya",
//     email : "dee@yahoo.in",
//     age : 22
// });

// //save
// user1.save()
// user2.save()
// user3
// .save()
// .then( (res) => {
//     console.log(res)
// })
// .catch( (err) => {
//     console.log(err)
// });

//Inserting many object/document

// User.insertMany([
//     {name : "T", email: "t@gmail.com", age:60},
//     {name : "Z", email: "z@gmail.com", age:65},
//     {name : "M", email: "m@gmail.com", age:90}
// ])
// .then( (data) => {
//     console.log(data)
// });


//Find operation

//1- find
// User.find({ age: {$gte: 60}})
// .then( (data) => {
//     console.log(data);
// })
// .catch( (err) => {
//     console.log(err)
// });

//2-findone
// User.findOne({ age: {$gte: 60}})
// .then( (data) => {
//     console.log(data);
// })
// .catch( (err) => {
//     console.log(err)
// });

//3-findbyid
// User.findById({ _id : "6b2a25d424e007ff6cffc135"})
// .then( (data) => {
//     console.log(data);
// })
// .catch( (err) => {
//     console.log(err)
// });


//Update

//1-updateOne
// User.updateOne( {name: "Divya"}, {age: 8})
// .then( (data) => {
//      console.log(data);
//  })
//  .catch( (err) => {
//      console.log(err)
// });

//2-updateMany
// User.updateMany( {age: {$gt:60}}, {age: 99})
// .then( (data) => {
//      console.log(data);
//  })
//  .catch( (err) => {
//      console.log(err)
// });

//3-findOneAndUpdate
// User.findOneAndUpdate( {name: "Divya"}, {age: 88}, { new: true})
// .then( (data) => {
//      console.log(data);
//  })
//  .catch( (err) => {
//      console.log(err)
// });

//4-findByIdAndUpdate
// User.findByIdAndUpdate( {_id : "6b2a25d424e007ff6cffc135"}, {age: 80}, { new: true})
// .then( (data) => {
//      console.log(data);
//  })
//  .catch( (err) => {
//      console.log(err)
// });


//Delete

//1-deleteone
// User.deleteOne( {name: "M"})
// .then( (data) => {
//      console.log(data);
//  })
//  .catch( (err) => {
//      console.log(err)
// });

//2-deletemany
// User.deleteMany( {age : {$lt: 50}})
// .then( (data) => {
//      console.log(data);
//  })
//  .catch( (err) => {
//      console.log(err)
// });

//3-findbyidanddelete
// User.findByIdAndDelete( {_id:"6b2a27c620514cf9d100d72e"})
// .then( (data) => {
//      console.log(data);
//  })
//  .catch( (err) => {
//      console.log(err)
// });

//4-findoneanddelete
User.findOneAndDelete( {age : {$lt: 70}})
.then( (data) => {
     console.log(data);
 })
 .catch( (err) => {
     console.log(err)
});