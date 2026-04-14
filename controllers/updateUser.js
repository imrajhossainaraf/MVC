import users from "../models/users.js";

const updateUser = (req, res) => {
    const id = req.params.id;
    const { name, email, password } = req.body;
    const user = users.find(user => user.id === id);
    if (!user) {
        res.status(404).json({ message: "User not found" });
    }
    user.name = name || user.name;
    user.email = email || user.email;
    user.password = password || user.password;
    res.status(200).json({confirm: "User updated successfully", user});
}
export default updateUser;