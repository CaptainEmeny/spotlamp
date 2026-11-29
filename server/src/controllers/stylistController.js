import {
    createStylist as saveStylist,
    deleteStylist as removeStylist,
    getStylist as findStylist,
    listStylists,
    updateStylist as saveStylistChanges,
} from "../services/stylistAccess.js";

function sendServerError(res, error) {
    console.error("Stylist request failed:", error);
    return res.status(500).json({
        error: {
            code: "SERVER_ERROR",
            message: "The stylist request could not be completed.",
        },
    });
}

function parseId(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        res.status(400).json({
            error: {
                code: "INVALID_REQUEST",
                message: "Stylist ID must be a positive number.",
            },
        });
        return null;
    }
    return id;
}

function normalizeSpecialties(value) {
    if (typeof value === "string") return value.trim();
    if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
        return value.map((item) => item.trim()).filter(Boolean).join(", ");
    }
    return "";
}

export async function getAllStylists(req, res) {
    try {
        const stylists = await listStylists();
        return res.status(200).json({ data: stylists });
    } catch (error) {
        return sendServerError(res, error);
    }
}

export async function getStylistById(req, res) {
    const id = parseId(req, res);
    if (id === null) return;

    try {
        const stylist = await findStylist(id);
        if (!stylist) {
            return res.status(404).json({
                error: {
                    code: "NOT_FOUND",
                    message: "Stylist not found.",
                },
            });
        }
        return res.status(200).json({ data: stylist });
    } catch (error) {
        return sendServerError(res, error);
    }
}

export async function createStylist(req, res) {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const location = typeof body.location === "string" ? body.location.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const specialties = normalizeSpecialties(body.specialties);
    const bio = typeof body.bio === "string" ? body.bio.trim() : "";

    if (!name || !location || !email || !password || !specialties) {
        return res.status(400).json({
            error: {
                code: "INVALID_REQUEST",
                message: "Name, location, email, password, and specialties are required.",
            },
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            error: {
                code: "INVALID_REQUEST",
                message: "Password must be at least 8 characters long.",
            },
        });
    }

    try {
        const stylist = await saveStylist({
            name,
            location,
            email,
            password,
            specialties,
            bio,
        });
        return res.status(201).json({ data: stylist });
    } catch (error) {
        if (error?.code === "P2002") {
            return res.status(409).json({
                error: {
                    code: "EMAIL_ALREADY_REGISTERED",
                    message: "A stylist with this email already exists.",
                },
            });
        }
        return sendServerError(res, error);
    }
}

export async function updateStylist(req, res) {
    const id = parseId(req, res);
    if (id === null) return;

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const data = {};
    for (const field of ["name", "location", "bio"]) {
        if (body[field] !== undefined) {
            if (typeof body[field] !== "string") {
                return res.status(400).json({
                    error: {
                        code: "INVALID_REQUEST",
                        message: `${field} must be a string.`,
                    },
                });
            }
            data[field] = body[field].trim();
        }
    }
    if (body.specialties !== undefined) {
        data.specialties = normalizeSpecialties(body.specialties);
        if (!data.specialties) {
            return res.status(400).json({
                error: {
                    code: "INVALID_REQUEST",
                    message: "Specialties must be a non-empty string or list of strings.",
                },
            });
        }
    }

    try {
        const stylist = await saveStylistChanges(id, data);
        return res.status(200).json({ data: stylist });
    } catch (error) {
        if (error?.code === "P2025") {
            return res.status(404).json({
                error: {
                    code: "NOT_FOUND",
                    message: "Stylist not found.",
                },
            });
        }
        return sendServerError(res, error);
    }
}

export async function deleteStylist(req, res) {
    const id = parseId(req, res);
    if (id === null) return;

    try {
        if (!(await removeStylist(id))) {
            return res.status(404).json({
                error: {
                    code: "NOT_FOUND",
                    message: "Stylist not found.",
                },
            });
        }
        return res.status(204).send();
    } catch (error) {
        return sendServerError(res, error);
    }
}
