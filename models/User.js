import mongoose from "mongoose";



const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required : true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    age:{
        type: String,
        required: true
    },
    role:{
        type:String,
        enum: ["admin","user"],
        default: "user"
    }

},

{
    timestamps: true
}
)

export default mongoose.model("User", userSchema)