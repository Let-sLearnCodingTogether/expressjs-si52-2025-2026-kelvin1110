import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema(
    {
        displayName : {
            type : String,
            require : [true, "User name wajib diisi" ],
            unique : true,
            trim : true
        },
        profilePicture :   {
            type : String,
            require : [true, "Profile Picture name wajib diisi" ],
            unique : true,
            trim : true
        },

        Bio :   {
            type : String,
            minlength : [10, "minimal 10 karakter"],
            maxlength : [10, "minimal 10 karakter"],
            required :[true,"Profile picture wajub diisi"],
            trim : true
        
        },

        user :   {
            type : mongoose.Schema.Types.ObjectId,
            require : [true, "User name wajib diisi" ],
            unique : true,
            trim : true
        },
    },{
        timestamps : true
    }
)
const ProfileModel = mongoose.Model("Profile",ProfileSchema)

export default ProfileModel