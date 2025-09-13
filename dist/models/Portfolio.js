"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const portfolioSchema = new mongoose_1.default.Schema({
    userId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    schemaCode: { type: Number, required: true },
    units: { type: mongoose_1.default.Schema.Types.Decimal128, required: true },
    purchaseNav: { type: mongoose_1.default.Schema.Types.Decimal128, required: true },
    purchaseDate: { type: Date, default: Date.now },
}, { timestamps: true });
exports.default = mongoose_1.default.model("Portfolio", portfolioSchema);
