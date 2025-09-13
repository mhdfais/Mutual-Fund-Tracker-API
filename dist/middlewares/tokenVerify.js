"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const tokenVerify = (req, res, next) => {
    var _a;
    // console.log("tokenVerify:", req.method, req.originalUrl, req.cookies);
    // console.log('hee')
    try {
        const token = (_a = req.headers.authorization) === null || _a === void 0 ? void 0 : _a.split(" ")[1];
        if (!token)
            return void res.status(401).json({ message: "access denied" });
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET_KEY);
        // console.log(decoded)
        req.user = decoded;
        next();
    }
    catch (error) {
        res.status(403).json({ message: "invalid token" });
    }
};
exports.default = tokenVerify;
