exports.createUser = async (req, res) => {
  req.logger.info("User creation initiated");
  const { name, email } = req.body;
  try {
    const user = await req.models.User.create({ name, email });
    req.logger.info("User creation succesfully");
    res.json(user);
  } catch (err) {
    req.logger.error(`Unable to create user ${err}`);
    res.status(500).json({ error: err.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    req.logger.info(
      `Received request to fetch users: ${req.originalUrl} - ${req.method} - ${req.ip}`
    );
    const users = await req.models.User.findAll();
    req.logger.info("User list retrieved successfully");
    res.status(200).json(users);
  } catch (err) {
    req.logger.error(`Error fetching users: ${err.message}`);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
