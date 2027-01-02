const express = require("express");
const mode = require("../../controllers/contactMode");
const {
    isValidId,
    validateMethod,
    authentication,
    ownerChecker,
} = require("../../middlewares");
const {
    ValidationSchema,
    PatchSchema,
    NoteSchema,
} = require("../../schemas/Validation");

const router = express.Router();
const parseJSON = express.json();

router.get("/", parseJSON, authentication, mode.getAll);

router.get(
    "/:contactId",
    parseJSON,
    authentication,
    isValidId,
    ownerChecker,
    mode.getById
);

router.post(
    "/",
    parseJSON,
    authentication,
    validateMethod(ValidationSchema),
    mode.postItem
);

router.delete(
    "/:contactId",
    authentication,
    isValidId,
    ownerChecker,
    mode.deleteItem
);

router.patch(
    "/:contactId",
    parseJSON,
    authentication,
    isValidId,
    ownerChecker,
    validateMethod(ValidationSchema),
    mode.putItem
);

router.patch(
    "/:contactId/note",
    parseJSON,
    authentication,
    isValidId,
    ownerChecker,
    validateMethod(NoteSchema),
    mode.patchContactNote
);

router.patch(
    "/:contactId/favorite",
    parseJSON,
    authentication,
    isValidId,
    ownerChecker,
    validateMethod(PatchSchema),
    mode.patchItem
);

module.exports = router;
