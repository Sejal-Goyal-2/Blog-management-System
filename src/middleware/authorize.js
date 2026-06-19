const authorise = (req, res, next) => {
  try {
    let userIdFromParams = req.params.id;
    let loggedInUserId = req.userId;

    if (userIdFromParams !== loggedInUserId) {
      return res.status(403).json({ msg: "Forbidden Request, Not Authorised" });
    }

    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

module.exports = authorise;
