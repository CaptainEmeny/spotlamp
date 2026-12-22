import { beforeEach, expect, test, vi, describe } from "vitest";
import {
  createStylist,
  getAllStylists,
} from "./src/controllers/stylistController.js";
import {
  createStylist as saveStylist,
  listStylists,
} from "./src/services/stylistAccess.js";
import express from "express";
import request from "supertest";
import stylistRoutes from "./src/routes/stylistRoutes.js";


vi.mock("./src/services/stylistAccess.js", () => ({
  createStylist: vi.fn(),
  deleteStylist: vi.fn(),
  getStylist: vi.fn(),
  listStylists: vi.fn(),
  updateStylist: vi.fn(),
}));

const app = express();
app.use("/api/stylists", stylistRoutes);

beforeEach(() => {
  vi.clearAllMocks();
});

// unit tests
test("returns stylists from the database service", async () => {
  const stylists = [{ id: 1, name: "Sample Salon" }];
  listStylists.mockResolvedValue(stylists);
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };


  await getAllStylists({}, res);


  expect(res.status).toHaveBeenCalledWith(200);
  expect(res.json).toHaveBeenCalledWith({ data: stylists });
});


test("creates a stylist through the database service", async () => {
  const stylist = {
    id: 6,
    name: "Sample Salon",
    location: "Boston, MA",
    email: "sample@example.com",
    specialties: "Braids, Locs",
    bio: "A sample profile.",
  };
  saveStylist.mockResolvedValue(stylist);
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };


  await createStylist({
    body: {
      name: " Sample Salon ",
      location: " Boston, MA ",
      email: " SAMPLE@example.com ",
      password: "example-password",
      specialties: ["Braids", "Locs"],
      bio: " A sample profile. ",
    },
  }, res);


  expect(saveStylist).toHaveBeenCalledWith({
    name: "Sample Salon",
    location: "Boston, MA",
    email: "sample@example.com",
    password: "example-password",
    specialties: "Braids, Locs",
    bio: "A sample profile.",
  });
  expect(res.status).toHaveBeenCalledWith(201);
  expect(res.json).toHaveBeenCalledWith({ data: stylist });
  expect(res.json.mock.calls[0][0].data).not.toHaveProperty("passwordHash");
});


test("rejects a short password without writing to the database", async () => {
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };

  await createStylist({
    body: {
      name: "Sample Salon",
      location: "Boston, MA",
      email: "sample@example.com",
      password: "short",
      specialties: "Braids",
    },
  }, res);

  expect(res.status).toHaveBeenCalledWith(400);
  expect(saveStylist).not.toHaveBeenCalled();
});

// integration test
describe("GET /api/stylists", () => {
  test("returns a stylist with a salon name", async () => {

    const stylists = [
      {
        id: 1,
        name: "Sample Salon",
        location: "Boston, MA",
        email: "sample@example.com",
        specialties: "Braids",
        bio: "",
      },
    ];

    listStylists.mockResolvedValue(stylists);

    const response = await request(app)
      .get("/api/stylists");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: stylists });
  });
});
