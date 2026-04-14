import users from "../models/users.js";

const usersController = (req, res) => {
    res.json(users);
}

export default usersController;
