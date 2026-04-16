const getUsers = (req, res) => {
    console.log("Controller: getUsers")
    res.status(200).json({ message: "Controller executed successfully" })
}
const getList = (req, res) => {
    console.log("Controller: getList")
    res.status(200).json({ users: ["Sai", "Ravi", "Anu"] })
}
module.exports = { getUsers, getList }