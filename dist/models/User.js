"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const CommonEnums_1 = require("../enums/CommonEnums");
const userScheme = new mongoose_1.default.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: Object.values(CommonEnums_1.Roles),
        default: CommonEnums_1.Roles.USER,
        required: true,
    },
}, { timestamps: true });
exports.default = mongoose_1.default.model("User", userScheme);
