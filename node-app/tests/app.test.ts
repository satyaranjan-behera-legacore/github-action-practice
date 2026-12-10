
import { calculateGrade } from "../src/app";

describe("Student Grade Calculation", () => {

    test("should return A for marks 95", () => {
        expect(calculateGrade(95)).toBe("A");
    });

    test("should return B for marks 85", () => {
        expect(calculateGrade(85)).toBe("B");
    });

    test("should return C for marks 75", () => {
        expect(calculateGrade(75)).toBe("C");
    });

    test("should return D for marks 65", () => {
        expect(calculateGrade(65)).toBe("D");
    });

    test("should return F for marks 40", () => {
        expect(calculateGrade(40)).toBe("F");
    });

    test("should reject invalid marks", () => {
        expect(() => calculateGrade(110))
            .toThrow("Marks must be between 0 and 100");
    });

});

// describe("Intentional CI failure test", () => {
//   test("this test should fail", () => {
//     expect(1).toBe(2);
//   });
// });