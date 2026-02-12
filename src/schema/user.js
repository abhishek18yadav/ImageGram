
import mongoose from "mongoose";
const { Schema } = mongoose;
import bcrypt from "bcrypt";

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        minLength: 6
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: function (emailvalue) {
                return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(emailvalue);
            },
            message: 'Please enter a valid email'
        }
    },
    role: {
        type: String,
        default: "user",
        enum: ["user", "admin"]
    },
    password: {
        type: String,
        required: true,
        minLength: 6
    }
}, { timestamps: true });

userSchema.pre('save', function modifyPassword(next) {
    // this is mongoongoose middleware (simply hook) that is executed just before data od user being saved in the database
    // next --->  after modifying it is moved to next middleware(here it will moved to database )
    // and also  user will be accessible here
    const user = this;
    const SALT = bcrypt.genSaltSync(9);
    const hashPassword = bcrypt.hashSync(user.password, SALT);
    user.password = hashPassword;
    next();
})

const user = mongoose.model('user', userSchema);
export default user;