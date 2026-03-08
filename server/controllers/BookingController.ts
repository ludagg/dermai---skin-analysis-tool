import { Response } from "express";
import { AuthRequest } from "../middleware/auth.js";
import { BookingModel } from "../models/Booking.js";

export const BookingController = {
  create: (req: AuthRequest, res: Response) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    const { serviceId, bookingDate } = req.body;
    const result = BookingModel.create({
      user_id: req.user.id,
      service_id: serviceId,
      booking_date: bookingDate
    });
    res.status(201).json({ id: result.lastInsertRowid });
  },

  getUserBookings: (req: AuthRequest, res: Response) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    const bookings = BookingModel.findByUserId(req.user.id);
    res.json(bookings);
  }
};
