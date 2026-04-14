import users from "../models/users.js";

const deleteUser = (req, res) => {
    const id = req.params.id;
    const user = users.find(user => user.id === id);
    if (!user) {
        res.status(404).json({ message: "User not found" });
    }
    users.splice(users.indexOf(user), 1);
    res.status(200).json({confirm: "User deleted successfully", user});
}
export default deleteUser;