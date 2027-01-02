const { describe, expect, test } = require("@jest/globals");
const { NoteSchema, ValidationSchema } = require("./Validation");

describe("Contact validation", () => {
    const baseContact = {
        name: "Jane Doe",
        phone: "5551234567",
    };

    test("accepts optional email and avatar URL", () => {
        const { error } = ValidationSchema.validate({
            ...baseContact,
            email: "jane@example.com",
            avatarURL: "https://example.com/avatar.png",
        });

        expect(error).toBeUndefined();
    });

    test("allows empty optional email and avatar URL", () => {
        const { error } = ValidationSchema.validate({
            ...baseContact,
            email: "",
            avatarURL: "",
        });

        expect(error).toBeUndefined();
    });

    test("rejects malformed email and avatar URL", () => {
        const { error } = ValidationSchema.validate({
            ...baseContact,
            email: "not-an-email",
            avatarURL: "not-a-url",
        });

        expect(error).toBeDefined();
    });

    test("accepts note text and an empty note", () => {
        expect(NoteSchema.validate({ note: "Call after lunch" }).error)
            .toBeUndefined();
        expect(NoteSchema.validate({ note: "" }).error).toBeUndefined();
    });

    test("requires the note field", () => {
        expect(NoteSchema.validate({}).error).toBeDefined();
    });
});
