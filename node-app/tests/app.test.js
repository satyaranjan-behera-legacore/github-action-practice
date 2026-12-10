"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("../src/app");
describe("Student Grade Calculation", () => {
    test("should return A for marks 95", () => {
        expect((0, app_1.calculateGrade)(95)).toBe("A");
    });
    test("should return B for marks 85", () => {
        expect((0, app_1.calculateGrade)(85)).toBe("B");
    });
    test("should return C for marks 75", () => {
        expect((0, app_1.calculateGrade)(75)).toBe("C");
    });
    test("should return D for marks 65", () => {
        expect((0, app_1.calculateGrade)(65)).toBe("D");
    });
    test("should return F for marks 40", () => {
        expect((0, app_1.calculateGrade)(40)).toBe("F");
    });
    test("should reject invalid marks", () => {
        expect(() => (0, app_1.calculateGrade)(110))
            .toThrow("Marks must be between 0 and 100");
    });
});
