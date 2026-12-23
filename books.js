const mongoose = require('mongoose');

main()
.then(() => {
    console.log("connenction successful");
})

.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

//schema
const bookSchema = new mongoose.Schema( {
    title :{
        type: String,
        required: true,
        maxLength: 20,
    },
    author : {
        type: String,
    },
    price : {
        type: Number,
    },
    discount : {
        type: Number,
        default : 20,
    },
    category : {
        type: String,
        enum: ["fiction", "non-fiction"],
    },
    genre : {
        type: [String],
    },
});

//model class
const Book = mongoose.model("Book",bookSchema);

//insert data
let book1 = new Book( {
    title: "Man",
    author: "D",
    price: 120,
    category: "fiction",
    genre: ["comics, superhero"],
});

book1
 .save()
 .then( (res) => {
    console.log(res)
})
 .catch( (err) => {
    console.log(err)
});

