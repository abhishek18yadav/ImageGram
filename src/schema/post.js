import mongoose from "mongoose";

import { Schema } from "mongoose";

const postSchema = new Schema({
    caption: {
        type: String,
        require: true,
        minLength: 5
    },
    image: {
        type: String,
        require: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'user',
    }

},{timestamps:true})
const post = mongoose.model('post', postSchema);
export default post;