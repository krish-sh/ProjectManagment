import { ApiResponse } from "../utils/api-response.js";
import { AsyncHandler } from "../utils/async-handler.js";

// It is also ok but we do it in simple and advance way
/*
const HealthCheck = async (req, res, next) => {
  try {
    res
      .status(200)
      .json(new ApiResponse(200, { message: "Server is running" }));
  } catch (error) {
    next(error);
  }
};
*/

const HealthCheck = AsyncHandler(async (req, res) => {
  res
  .status(200)
  .json(new ApiResponse(200, { message: "Server is running" }));
});

export { HealthCheck };
