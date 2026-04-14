const error = (req, res) => {
    res.status(404).json({
        confirmation: "failed to find the specified url",
        message: "404 Not Found"
    })
}

export default error;