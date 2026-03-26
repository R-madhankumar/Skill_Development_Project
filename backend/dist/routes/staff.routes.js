"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const staff_controller_1 = require("../controllers/staff.controller");
const protect_1 = require("../middleware/protect");
const router = (0, express_1.Router)();
router.get('/students', protect_1.protect, staff_controller_1.getStudents);
router.get('/export', protect_1.protect, staff_controller_1.exportStudents);
exports.default = router;
