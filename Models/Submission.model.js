const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    problemId:{
        type: mongoose.Schema.ObjectId,
        ref: 'Problem',
        required: true
    },
    language:{
        type: String,
        required: true
    },
    sourceCode:{
        type: String,
        required: true
    },
    verdict:{
        type: String,
        required: true
    },
    executionTime: {
      type: Number 
    },
    memory: {
      type: Number 
    }
}, {timestamps:true}
);

module.exports = mongoose.model("Submission",submissionSchema) //Schema = configuration object, Model = compiled version connected to MongoDB