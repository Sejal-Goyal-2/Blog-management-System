const userModel = require("../models/userModel");
const {
  isValid,
  isValidName,
  isValidEmail,
  isValidContact,
  isValidPassword,
} = require("../utils/validator");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

//SignUp User

const signupUser = async (req, res) => {
  try {
    let userData = req.body;

    if (Object.keys(userData).length === 0) {
      return res.status(400).json({ msg: "Bad Request! No Data Provided" });
    }

    let { name, email, contactNo, address, password } = userData;

    // name validation

    if (!isValid(name)) {
      return res.status(400).json({ msg: "Name is required" });
    }

    if (name.length < 2 || !isValidName(name)) {
      return res.status(400).json({ msg: "Invalid Name" });
    }

    // Email Validation

    if (!isValid(email)) {
      return res.status(400).json({ msg: "Email is Required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ msg: "Invalid Email" });
    }

    const duplicateEmail = await userModel.findOne({ email });
    if (duplicateEmail) {
      return res.status(400).json({ msg: "Email Already Exists" });
    }

    // Contact No.
    if (!isValid(contactNo)) {
      return res.status(400).json({ msg: "Contact Number is Required" });
    }

    if (!isValidContact(contactNo)) {
      return res.status(400).json({ msg: "Invalid Contact Number" });
    }

    const duplicateContact = await userModel.findOne({ contactNo });
    if (duplicateContact) {
      return res.status(400).json({ msg: "Contact Number Already Exists" });
    }

    // Address Validation

    if (!isValid(address)) {
      return res.status(400).json({ msg: "Address is Required" });
    }

    // Password Validation

    if (!isValid(password)) {
      return res.status(400).json({ msg: "Password is Required" });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({ msg: "Invalid Password" });
    }

    let hashedPassword = await bcrypt.hash(password, 10);
    userData.password = hashedPassword;

    let addUser = await userModel.create(userData);
    res.status(201).json({ msg: "User Added Successfully", addUser });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error" });
    console.log(error);
  }
};

//Login User

const loginUser = async (req, res) => {
  try {
    const data = req.body;

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ msg: "Bad Request, No Data Provided" });
    }

    let { email, password } = data;

    if (!isValid(email)) {
      return res.status(400).json({ msg: "Email is Required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ msg: "Invalid Email" });
    }

    if (!isValid(password)) {
      return res.status(400).json({ msg: "Password is Required" });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({ msg: "Invalid Password" });
    }

    let user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: "User Not Found" });
    }

    let passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(400).json({ msg: "Incorrect Password" });
    }

    let token = jwt.sign(
      {
        userId: user._id,
      },
      "Blog-Management",
      { expiresIn: "24h" },
    );
    res.status(200).json({ msg: "Login successfully", token });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error" });
    console.log(error);
  }
};

// Get All Users

const getAllUsers = async (req, res) => {
  try {
    let users = await userModel.find();

    if (users.length === 0) {
      return res.status(404).json({ msg: "No Users Found" });
    }

    return res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error" });
    console.log(error);
  }
};

// Get User Profile

const getUser = async (req, res) => {
  try {
    let id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "Invalid ID" });
    }

    let user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    return res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error" });
    console.log(error);
  }
};

// update user Profile

const updateUser = async (req, res) => {
  try {
    let id = req.params.id;
    let userData = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "Invalid Id" });
    }

    if (Object.keys(userData).length === 0) {
      return res.status(400).json({ msg: "Bad Request, No Data Provided" });
    }

    let { name, email, contactNo, password, address } = userData;

    if (name !== undefined) {
      if (!isValid(name)) {
        return res.status(400).json({ msg: "Name is required" });
      }

      if (name.length < 2 || !isValidName(name)) {
        return res.status(400).json({ msg: "Invalid Name" });
      }
    }

    // Email

    if (email !== undefined) {
      if (!isValid(email)) {
        return res.status(400).json({ msg: "Email is required" });
      }

      if (!isValidEmail(email)) {
        return res.status(400).json({ msg: "Invalid Email" });
      }

      let duplicateEmail = await userModel.findOne({ email, _id: { $ne: id } });
      if (duplicateEmail) {
        return res.status(400).json({ msg: "Email Already Exists" });
      }
    }

    // Contact Number

    if (contactNo !== undefined) {
      if (!isValid(contactNo)) {
        return res.status(400).json({ msg: "Contact Number is required" });
      }

      if (!isValidContact(contactNo)) {
        return res.status(400).json({ msg: "Invalid Contact Number" });
      }

      let duplicateContact = await userModel.findOne({
        contactNo,
        _id: { $ne: id },
      });
      if (duplicateContact) {
        return res.status(400).json({ msg: "Contact Number Already Exists" });
      }
    }

    // password
    if (password !== undefined) {
      if (!isValid(password)) {
        return res.status(400).json({ msg: "Password is required" });
      }

      if (!isValidPassword(password)) {
        return res.status(400).json({ msg: "Invalid Password" });
      }

      let hashedPassword = await bcrypt.hash(password, 10);
      userData.password = hashedPassword;
    }

    // address
    if (address !== undefined) {
      if (!isValid(address)) {
        return res.status(400).json({ msg: "Address is Required" });
      }
    }

    let updatedUser = await userModel.findByIdAndUpdate(id, userData, {
      new: true,
    });

    if (!updateUser) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    return res
      .status(200)
      .json({ msg: "user Updated Successfully", data: updatedUser });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error" });
    console.log(error);
  }
};

//Delete user Profile

const deleteUser = async (req, res) => {
  try {
    let id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "Invalid ID" });
    }

    let deletedUserProfile = await userModel.findByIdAndDelete(id);
    if (!deletedUserProfile) {
      return res.status(404).json({ msg: "User Not Found or already deleted" });
    }

    res.status(200).json({ msg: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error" });
    console.log(error);
  }
};

module.exports = {
  signupUser,
  loginUser,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
};
