import users from "../models/users.js";
import { v4 as uuidv4 } from "uuid";
const handlePost = (req, res) => {
    const { name, email, password } = req.body;
    const newUser = {
        id: uuidv4(),
        name,
        email,
        password
    }
    users.push(newUser);
    res.json(users)
    res.status(200);
}

export default handlePost;