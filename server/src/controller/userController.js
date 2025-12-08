import userModel from '../model/userSchema.js'
const signUp = async (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({message : "Username cannot be empty"})
    }

    try {
        const user = await userModel.create({username});
        console.log("User created successfully: ", user);
        res.status(200).json({message : "User created successfully: ", user})
    } catch (error) {
        console.log(error);
        res.status(400).json({message : "Server error"});
    }
}

export { signUp };