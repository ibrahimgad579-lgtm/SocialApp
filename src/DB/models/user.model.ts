import mongoose, { Types } from "mongoose";
import {hashSync} from "bcrypt"
import { GenderEnum, RoleEnum } from "../../common/enum/user.enum";






export interface IUser {
    fName:string,
    lName:string,
    email:string,
    password:string,
    gender?:GenderEnum,
    role?:RoleEnum,
    isConfirmed?:boolean,
    phone?:string,
    profileImage?:string,
    friends : Types.ObjectId[]
}

const userSchema = new mongoose.Schema<IUser>({
    fName:{type: String, trim: true, minLength: 3,maxLength: 20,required: true},
    lName:{type: String, trim: true, minLength: 3,maxLength: 20,required: true},
    email:{type: String, trim: true, unique: true,required: true},
    password:{type: String, trim: true, required: true},
    gender:{type: String, enum: [GenderEnum.female, GenderEnum.male],default:GenderEnum.male},
    role:{type: String, enum: [RoleEnum.user, RoleEnum.admin],default:RoleEnum.user},
    phone:String,
    profileImage:String,
    isConfirmed:Boolean,
    friends: [{type : Types.ObjectId,ref: "User"}]
    
},{
    timestamps: true,
    strictQuery: true
})
 
/*  userSchema.pre("save", function(){
    console.log("===============pre save=======")
    console.log(this);
    this.password = hashSync(this.password, 12)

})

userSchema.post("save", function(){
    console.log("===============post save=======")
    console.log(this)
})
 
userSchema.pre("validate", function(){
    console.log("===============pre validate hook=======")
    console.log(this);
    

})

userSchema.post("validate", function(){
    console.log("===============post validate=======")
    console.log(this)
}) 

userSchema.pre("updateOne", function(){
    console.log("===============pre updateOne hook=======")
    console.log(this);
    

})

userSchema.post("updateOne", function(){
    console.log("===============post updateOne hook=======")
    console.log(this)
}) 
 userSchema.pre("insertMany", function(){
    console.log("===============pre insertMany hook=======")
    console.log(this);
    

})

userSchema.post("insertMany", function(){
    console.log("===============post insertMany hoook=======")
    console.log(this)
}) 
 */



const userModel = mongoose.models.User || mongoose.model<IUser>("User",userSchema)
export default userModel