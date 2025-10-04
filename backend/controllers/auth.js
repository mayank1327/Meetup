import httpStatus from "http-status";
import bcrypt, {hash} from "bcrypt";
import crypto from "crypto";
import User from "../models/user.js"

// login 
const login = async (req, res) => {
      const {username , password} = req.body;

      if(!username || !password) {
        return res.status(404).json({message : "Please Provide"});
      }


    try {
        
        const user = await User.findOne({username});

        if(!user) {
            return res.status(httpStatus.NOT_FOUND).json({message:"user not Found"});
        }
        
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if(isPasswordCorrect) {
            let token = crypto.randomBytes(20).toString("hex");//jwt //passport
            user.token = token;
            await user.save();
            return  res.status(httpStatus.OK).json({message: token});
        }else {
            return res.status(httpStatus.UNAUTHORIZED).json({message : "Invalid Username or Password"});
        }
    }
    catch (e) {
        return  res.status(500).json({message:"Something went Wrong ", e});
    }
}
// register 
const register = async (req, res) => {
    console.log(req.body);
    const {name, username, email , password} = req.body;

    try {
        const existingUser = await User.findOne({username});

        if(existingUser) {
            return res.status(httpStatus.FOUND).json({message: "User already Exist"});
        } 
        const hashedPassword = await bcrypt.hash(password,10);
       

        const newUser = new User( {
            name: name,
            username: username,
            email:email,
            password: hashedPassword
        })

        console.log(newUser);

        await newUser.save();

     return res.status(httpStatus.CREATED).json({message: "Account is Created"});
        
    }catch(e){
       return res.status(`something went wrong with error ${e}`);
    }

}

export {login , register};