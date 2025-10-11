import mongoose from "mongoose";

const LinkSchema = new mongoose.Schema(
    {
        title : {
            type : String,
            require : [true, "Title name wajib diisi" ],
            unique : true,
            trim : true
        },

        icon :   {
            type : String,
            require : [true, "Icon name wajib diisi" ],
            unique : true,
            trim : true
        },

        url :   {
            type : String,
            require : [true, "tempelkan Url anda" ],
            unique : true,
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
const LinkModel = mongoose.Model("Link",LinkSchema)

export default LinkModel