/*
        src/
    ├── models/
    │   ├── User.js
    │   ├── Problem.js
    │   └── Submission.js
    ├── routes/
    │   ├── auth.routes.js
    │   ├── problem.routes.js
    │   └── submit.routes.js
    ├── controllers/
    ├── services/
    │   └── judge0.service.js
    ├── middleware/
    │   └── auth.middleware.js
    └── server.js
*/

const mongoose = require("mongoose");

const problemsSchema = new mongoose.Schema(
    {
        title : {
            type : String,
            required : true
        },
        desciption : {
            type : String,
            required : true
        },
        testcases: [
            {
                input : {
                    type : String,
                    required : true
                },
                expectedoutput : {
                    type : String,
                    required : true
                } 
            }            
        ]
    }
);

module.exports = mongoose.model('Problems', problemsSchema);