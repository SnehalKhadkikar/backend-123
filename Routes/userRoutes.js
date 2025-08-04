const express = require("express");
const router = express.Router();
const User = require("./../Module/Users");

router.post('/register',async(req, res)=>{
    try{
        const {name,email,password,age,mobile_no} = req.body;
        const newUser = await User.create({name,email,password,age,mobile_no});
        res.json(newUser);
    } catch (error){
        res.status(500).json({error:"Error creating user "});
    }
});

// ✅ READ: Get all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find(); // get all users
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Error fetching users" });
  }
});

router.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body, // data to update
      { new: true } // return updated document
    );
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: "Error updating user" });
  }
});

// ✅ DELETE: Delete user by ID
router.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting user" });
  }
});


module.exports = router;
