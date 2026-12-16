const validateRequest = (schema) => {
  return (req, res, next) => {
    // Data validate karo
    const { error, value } = schema.validate(req.body);

    // Agar error hai
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    // Validated data ko update karo
    req.body = value;

    next();
  };
};

module.exports = validateRequest;
