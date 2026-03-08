import db from "../database.js";

export interface Booking {
  id?: number;
  user_id: number;
  service_id: number;
  booking_date: string;
  status?: string;
  created_at?: string;
}

export const BookingModel = {
  create: (booking: Booking) => {
    const stmt = db.prepare("INSERT INTO bookings (user_id, service_id, booking_date) VALUES (?, ?, ?)");
    return stmt.run(booking.user_id, booking.service_id, booking.booking_date);
  },
  findByUserId: (userId: number) => {
    return db.prepare(`
      SELECT b.*, s.name as service_name
      FROM bookings b
      JOIN services s ON b.service_id = s.id
      WHERE b.user_id = ?
    `).all(userId);
  }
};
