// const jwt = require("jsonwebtoken");
// const JWT_SECRET = require("../Config/web.secret").jwt_secret;

// module.exports = {
//     validateJWTToken : (req, res, next) => {
//         const token = req.headers.authorization;

//         if (!token) {
//             return res.status(401).json({message: "Authorization token is missing."})
//         }

//         jwt.verify(token.split(" ")[1], JWT_SECRET, (err, user) => {
//             if (err) {
//                 return res.status(403).json({message: "Invalid or expired token."})
//             }

//             req.user = user
//             next()
//         })
//     } 
// }


const jwt = require("jsonwebtoken");
const JWT_SECRET = require("../Config/web.secret").jwt_secret;
const createError = require("../Utils/createError");

module.exports = {
  validateJWTToken: (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check authorization header
    if (!authHeader) {
      return next(
        createError(
          "Authorization token is missing.",
          401,
          "AUTHENTICATION_REQUIRED"
        )
      );
    }

    // Extract Bearer token
    const authParts = authHeader.trim().split(/\s+/);

    if (
      authParts.length !== 2 ||
      authParts[0].toLowerCase() !== "bearer" ||
      !authParts[1]
    ) {
      return next(
        createError(
          "Invalid authorization header.",
          401,
          "ACCESS_TOKEN_INVALID"
        )
      );
    }

    const token = authParts[1];

    // Verify JWT token
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        if (err.name === "TokenExpiredError") {
          return next(
            createError(
              "Your session has expired.",
              401,
              "ACCESS_TOKEN_EXPIRED"
            )
          );
        }

        return next(
          createError(
            "Invalid access token.",
            401,
            "ACCESS_TOKEN_INVALID"
          )
        );
      }

      req.user = user;
      next();
    });
  },
};
