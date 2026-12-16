const Joi = require("joi");

const registerSchema = Joi.object({
  name: Joi.string().required(),

  username: Joi.string().min(3).max(20).required(),

  email: Joi.string().email().required(),

  password: Joi.string().min(8).required(),
});

const loginSchema = Joi.object({
  loginId: Joi.string().trim().required(),
  password: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema };
