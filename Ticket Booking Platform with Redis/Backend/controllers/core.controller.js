const axios = require("axios");
const log = require("./logger.js");
const model = require("../models/index.js");
const jwt = require("jsonwebtoken");
const config = require("../config/jwt.config.js");
const redisClient = require("../redisClient.js");
const bcrypt = require("bcryptjs");
const db = require("../models/index.js");
const { clearCache } = require("../middleware/cache.js");
const { Op, literal } = require("sequelize");
const moment = require("moment-timezone");

exports.register_user = async (req, res) => {
  log.coreLogger.info(
    `Register user process started ${req.originalUrl} - ${req.method} - ${req.ip}`
  );

  try {
    const { name, phone_number, email, password, address } = req.body;

    let check_customer_exists = await model.customers.findOne({
      where: { phone_number },
    });

    if (check_customer_exists) {
      log.coreLogger.info(
        `Customer already exists with phone number: ${phone_number}`
      );

      return res.json({
        status: 0,
        message: "Customer already exists with given phone number",
        customer_exists: 1,
      });
    }

    await model.customers.create({
      name,
      phone_number,
      email,
      password: bcrypt.hashSync(password),
      address,
    });

    log.coreLogger.info(`Customer registered successfully: ${phone_number}`);

    return res.json({
      status: 1,
      message: "Customer registered successfully",
    });
  } catch (error) {
    log.coreLogger.error(`Register user failed: ${error}`);
    res.status(500).json({ error: error.message });
  }
};

exports.customer_login = async (req, res) => {
  log.coreLogger.info(
    `Customer login process started ${req.originalUrl} - ${req.method} - ${req.ip}`
  );
  try {
    let { phone_number, password } = req.body;

    let get_customer = await model.customers.findOne({
      where: {
        phone_number: phone_number,
      },
    });
    // console.log(get_customer.dataValues.password);
    // return;
    if (get_customer == null) {
      log.coreLogger.info(
        `Customer not exists with phone number: ${phone_number}`
      );
      return res.json({
        status: 0,
        message: `Customer does not  exist`,
        customer_not_exists: 1,
      });
    } else {
      let compare_password = await bcrypt.compare(
        password,
        get_customer.dataValues.password
      );
      if (!compare_password) {
        return res.json({
          status: 0,
          message: "Password is incorrect",
          password_incorrect: 1,
        });
      } else {
        const secret = config.secret;
        var jwt_token = jwt.sign(
          {
            phone_number: get_customer.dataValues.phone_number,
          },
          secret
        );
        log.coreLogger.info(`Customer logged in successfully`);
        res.json({
          status: 1,
          message: "Customer logged in successfully",
          data: get_customer,
          token: jwt_token,
        });
      }
    }
  } catch (err) {
    console.log(err);
    log.coreLogger.error(`Customer logged in successfully`);
    res.json({
      status: 0,
      message: "Unable to login",
    });
  }
};

exports.add_event = async (req, res) => {
  log.coreLogger.info(
    `Add event process started ${req.originalUrl} - ${req.method} - ${req.ip}`
  );

  try {
    const {
      name,
      type,
      total_seats,
      available_seats,
      registration_end_date,
      status,
    } = req.body;

    await model.events.create({
      name,
      type,
      total_seats,
      available_seats,
      registration_end_date: moment(registration_end_date).endOf('day').toDate(),
      status,
    });

    log.coreLogger.info(`Event added successfully: ${name}`);

    return res.json({
      status: 1,
      message: "Event added successfully",
    });
  } catch (error) {
    log.coreLogger.error(`Add event failed: ${error}`);
    res.status(500).json({ error: error.message });
  }
};

exports.register_event = async (req, res) => {
  log.coreLogger.info(
    `Register event process started ${req.originalUrl} - ${req.method} - ${req.ip}`
  );

  try {
    const { name, phone_number, address, event, seats } = req.body;

    let register = await model.event_registry.create({
      name,
      phone_number,
      address,
      event,
      seats,
      status: "Active",
    });

    if (register) {
      let event_details = await model.events.findOne({
        where: { name: event },
      });

      let available_seats =
        event_details.dataValues.available_seats - parseInt(seats);

      await model.events.update(
        { available_seats },
        { where: { name: event } }
      );
    }

    log.coreLogger.info(
      `Event registered successfully | Event: ${event}, Phone: ${phone_number}`
    );

    return res.json({
      status: 1,
      message: "Event registered successfully",
    });
  } catch (error) {
    log.coreLogger.error(`Register event failed: ${error}`);
    res.status(500).json({ error: error.message });
  }
};

exports.get_all_events = async (req, res) => {
  log.coreLogger.info(
    `Get all events process started ${req.originalUrl} - ${req.method} - ${req.ip}`
  );

  try {
    const now = new Date();

    let events = await model.events.findAll({
      where: {
        status: "Opened",
        available_seats: {
          [Op.ne]: 0,
        },
        registration_end_date: {
          [Op.gte]: now,
        },
      },
    });

    events = events.map((e) => {
      e.dataValues.registration_end_date = moment(e.registration_end_date)
        .tz("Asia/Kolkata")
        .format("YYYY-MM-DD HH:mm:ss");
      return e;
    });

    log.coreLogger.info(`Fetched ${events.length} opened events`);

    return res.json({
      status: 1,
      message: "Events fetched successfully",
      data: events,
    });
  } catch (error) {
    log.coreLogger.error(`Get all events failed: ${error}`);
    res.status(500).json({ error: error.message });
  }
};

exports.get_registered_events = async (req, res) => {
  log.coreLogger.info(
    `Get registered events process started ${req.originalUrl} - ${req.method} - ${req.ip}`
  );

  try {
    let events = await model.event_registry.findAll({
      where: {
        phone_number: req.body.phone_number,
        status: {
          [model.Sequelize.Op.ne]: "Cancelled",
        },
      },
    });

    log.coreLogger.info(
      `Fetched registered events for phone: ${req.body.phone_number}`
    );

    return res.json({
      status: 1,
      message: "Events fetched successfully",
      data: events,
    });
  } catch (error) {
    log.coreLogger.error(`Get registered events failed: ${error}`);
    res.status(500).json({ error: error.message });
  }
};

exports.update_event = async (req, res) => {
  log.coreLogger.info(
    `Update event process started ${req.originalUrl} - ${req.method} - ${req.ip}`
  );

  try {
    const { status, seats, name } = req.body;
    const bookingId = req.params.id;

    const booking = await model.event_registry.findOne({
      where: { id: bookingId },
    });

    if (!booking) {
      log.coreLogger.info(`Event booking not found: ${bookingId}`);
      return res.status(404).json({
        status: 0,
        message: "Event booking not found",
      });
    }

    const oldSeats = booking.dataValues.seats;
    const newSeats = seats;

    const event = await model.events.findOne({ where: { name } });
    const availableSeats = event.dataValues.available_seats;

    const seatDifference = newSeats - oldSeats;

    if (
      status !== "Cancelled" &&
      seatDifference > 0 &&
      seatDifference > availableSeats
    ) {
      log.coreLogger.info(
        `Seat update failed | Requested: ${seatDifference}, Available: ${availableSeats}`
      );

      return res.status(400).json({
        status: 0,
        message: `Only ${availableSeats} seats are available. Cannot update booking.`,
      });
    }

    await model.event_registry.update(
      { seats: newSeats, status },
      { where: { id: bookingId } }
    );

    if (status === "Cancelled" && booking.dataValues.status !== "Cancelled") {
      await model.events.increment(
        { available_seats: oldSeats },
        { where: { name } }
      );
    } else if (seatDifference !== 0) {
      await model.events.increment(
        { available_seats: -seatDifference },
        { where: { name } }
      );
    }

    log.coreLogger.info(
      `Event updated successfully | Booking ID: ${bookingId}`
    );

    return res.json({
      status: 1,
      message: "Event updated successfully",
    });
  } catch (error) {
    log.coreLogger.error(`Update event failed: ${error}`);
    res.status(500).json({ error: error.message });
  }
};
