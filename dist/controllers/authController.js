"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signin = exports.signup = void 0;
const handleError_1 = require("../utils/handleError");
const httpStatusCodes_1 = __importDefault(require("../enums/httpStatusCodes"));
const User_1 = __importDefault(require("../models/User"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jwt_1 = require("../utils/jwt");
const signup = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password)
            return res
                .status(httpStatusCodes_1.default.BAD_REQUEST)
                .json({ success: false, message: "name,email,password are required" });
        const userExist = yield User_1.default.findOne({ email });
        if (userExist)
            return res
                .status(httpStatusCodes_1.default.BAD_REQUEST)
                .json({ success: false, message: "user already exists" });
        const hashPassword = yield bcryptjs_1.default.hash(password, 10);
        const user = yield User_1.default.create({ name, email, password: hashPassword });
        const token = (0, jwt_1.generateToken)({
            _id: user._id.toString(),
            email: user.email,
        });
        res.status(httpStatusCodes_1.default.CREATED).json({
            success: true,
            message: "user created successfully",
            token,
            user: { id: user._id, name: user.name, email: user.email },
        });
    }
    catch (err) {
        (0, handleError_1.errorHandler)(err, res);
    }
});
exports.signup = signup;
const signin = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res
                .status(400)
                .json({ success: false, message: "name and email is required" });
        const user = yield User_1.default.findOne({ email });
        if (!user)
            return res
                .status(httpStatusCodes_1.default.BAD_REQUEST)
                .json({ success: false, message: "user not found, please login" });
        const passwordMatch = yield bcryptjs_1.default.compare(password, user.password);
        if (!passwordMatch)
            return res
                .status(httpStatusCodes_1.default.BAD_REQUEST)
                .json({ success: false, message: "incorrect password" });
        const token = (0, jwt_1.generateToken)({
            _id: user._id.toString(),
            email: user.email,
        });
        res.json({
            success: true,
            message: "signin successfull",
            token,
            user: { id: user._id, name: user.name, email: user.email },
        });
    }
    catch (error) {
        (0, handleError_1.errorHandler)(error, res);
    }
});
exports.signin = signin;
