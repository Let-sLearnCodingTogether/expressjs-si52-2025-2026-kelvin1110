import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username : {
            type : String,
            require : [true, "User name wajib diisi" ],
            unique : true,
            trim : true
        },
        email  :   {
            type : String,
            require : [true, "Email name wajib diisi" ],
            unique : true,
            trim : true
        },

        password  :   {
            type : String,
            require : [true, "Password name wajib diisi" ],

        
        },
    },
    {
        timestamps : true
    }
)

const UserModel = mongoose.Model("user",userSchema)

export default UserModel