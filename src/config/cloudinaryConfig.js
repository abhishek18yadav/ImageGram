import multer from "multer";
import { CLOUD_NAME, API_KEY, API_SECRET } from'./serverconfig.js';

import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
// we are just manually configuring it

cloudinary.config({
    cloud_name: CLOUD_NAME,
    api_key: API_KEY,
    api_secret: API_SECRET,
    secure: true
});
// in pw , this was multerconfig.js
 const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'my-project-images',
        public_id: (req, file) => {
            
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            // cb(undefined, file.fieldname + "-" + uniqueSuffix + "." + file.mimetype.split("/")[1]);
            return file.fieldname + "-" + uniqueSuffix;
        }
    }
 });
export const parser = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (!file) {
            console.log(file);
            return cb(new Error("File not found"),false);
        }
        if (file.mimetype !== "image/jpeg" && file.mimetype !== "image/png") {
            return cb(new Error("File type not supported"),false);
        }
        cb(null, true);
    }
});
