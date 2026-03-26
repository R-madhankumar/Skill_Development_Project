"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const student_controller_1 = require("../controllers/student.controller");
const protect_1 = require("../middleware/protect");
const router = (0, express_1.Router)();
router.get('/me', protect_1.protect, student_controller_1.getMe);
router.put('/handles', protect_1.protect, student_controller_1.updateHandles);
exports.default = router;
