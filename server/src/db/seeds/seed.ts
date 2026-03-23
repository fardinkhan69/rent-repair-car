import "dotenv/config";

import {
  adminVerifications,
  carAvailability,
  carImages,
  cars,
  emailLogs,
  getDb,
  getPool,
  notifications,
  repairBookingNotes,
  repairBookings,
  repairServices,
  repairShopImages,
  repairShopSchedules,
  repairShops,
  repairStatusHistory,
  rentalBookingStatusHistory,
  rentalBookings,
  rideBookingNegotiations,
  rideBookingStatusHistory,
  rideBookings,
  rideOffers,
  userRoles,
  users,
} from "../../db";

const ids = {
  users: {
    admin: "10000000-0000-4000-8000-000000000001",
    driverA: "10000000-0000-4000-8000-000000000002",
    driverB: "10000000-0000-4000-8000-000000000003",
    riderA: "10000000-0000-4000-8000-000000000004",
    riderB: "10000000-0000-4000-8000-000000000005",
    repairOwner: "10000000-0000-4000-8000-000000000006",
  },
  cars: {
    driverASedan: "20000000-0000-4000-8000-000000000001",
    driverBSuv: "20000000-0000-4000-8000-000000000002",
  },
  userRoles: {
    admin: "11000000-0000-4000-8000-000000000001",
    driverAUser: "11000000-0000-4000-8000-000000000002",
    driverADriver: "11000000-0000-4000-8000-000000000003",
    driverACarOwner: "11000000-0000-4000-8000-000000000004",
    driverBUser: "11000000-0000-4000-8000-000000000005",
    driverBDriver: "11000000-0000-4000-8000-000000000006",
    driverBCarOwner: "11000000-0000-4000-8000-000000000007",
    riderAUser: "11000000-0000-4000-8000-000000000008",
    riderBUser: "11000000-0000-4000-8000-000000000009",
    repairOwnerUser: "11000000-0000-4000-8000-000000000010",
    repairOwnerShop: "11000000-0000-4000-8000-000000000011",
  },
  carImages: {
    sedanPrimary: "20100000-0000-4000-8000-000000000001",
    suvPrimary: "20100000-0000-4000-8000-000000000002",
  },
  carAvailability: {
    sedanAvailable: "21000000-0000-4000-8000-000000000001",
    suvBlocked: "21000000-0000-4000-8000-000000000002",
  },
  rentalBookings: {
    bookingA: "22000000-0000-4000-8000-000000000001",
  },
  rentalHistory: {
    pending: "22100000-0000-4000-8000-000000000001",
    approved: "22100000-0000-4000-8000-000000000002",
  },
  rideOffers: {
    dhakaChattogram: "30000000-0000-4000-8000-000000000001",
    rajshahiDhaka: "30000000-0000-4000-8000-000000000002",
  },
  rideBookings: {
    negotiationComplete: "31000000-0000-4000-8000-000000000001",
    awaitingDriver: "31000000-0000-4000-8000-000000000002",
  },
  rideNegotiations: {
    riderStart: "31100000-0000-4000-8000-000000000001",
    driverCounter: "31100000-0000-4000-8000-000000000002",
    riderAccept: "31100000-0000-4000-8000-000000000003",
  },
  rideHistory: {
    bookingPending: "31200000-0000-4000-8000-000000000001",
    bookingNegotiating: "31200000-0000-4000-8000-000000000002",
    bookingConfirmed: "31200000-0000-4000-8000-000000000003",
    awaitingPending: "31200000-0000-4000-8000-000000000004",
  },
  repairShop: {
    primeGarage: "40000000-0000-4000-8000-000000000001",
  },
  repairShopImages: {
    storefront: "40100000-0000-4000-8000-000000000001",
  },
  repairService: {
    diagnostics: "41000000-0000-4000-8000-000000000001",
  },
  repairSchedule: {
    monday: "42000000-0000-4000-8000-000000000001",
  },
  repairBooking: {
    bookingA: "43000000-0000-4000-8000-000000000001",
  },
  repairStatus: {
    confirmed: "43100000-0000-4000-8000-000000000001",
    inspection: "43100000-0000-4000-8000-000000000002",
  },
  repairNote: {
    noteA: "43200000-0000-4000-8000-000000000001",
  },
  notifications: {
    rideConfirmed: "50000000-0000-4000-8000-000000000001",
    repairUpdate: "50000000-0000-4000-8000-000000000002",
  },
  adminVerification: {
    repairShopVerified: "51000000-0000-4000-8000-000000000001",
  },
  emailLog: {
    rideConfirmed: "52000000-0000-4000-8000-000000000001",
  },
};

async function main() {
  const db = getDb();

  await db.insert(users).values([
    {
      id: ids.users.admin,
      name: "Platform Admin",
      email: "admin@carrentrepair.dev",
      phone: "+8801700000001",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    },
    {
      id: ids.users.driverA,
      name: "Rahim Hasan",
      email: "rahim.driver@carrentrepair.dev",
      phone: "+8801700000002",
      imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    },
    {
      id: ids.users.driverB,
      name: "Sadia Akter",
      email: "sadia.driver@carrentrepair.dev",
      phone: "+8801700000003",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    },
    {
      id: ids.users.riderA,
      name: "Nafis Chowdhury",
      email: "nafis.rider@carrentrepair.dev",
      phone: "+8801700000004",
      imageUrl: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128",
    },
    {
      id: ids.users.riderB,
      name: "Farzana Islam",
      email: "farzana.rider@carrentrepair.dev",
      phone: "+8801700000005",
      imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    },
    {
      id: ids.users.repairOwner,
      name: "Prime Garage Owner",
      email: "garage.owner@carrentrepair.dev",
      phone: "+8801700000006",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
    },
  ]).onConflictDoNothing();

  await db.insert(userRoles).values([
    { id: ids.userRoles.admin, userId: ids.users.admin, role: "ADMIN" },
    { id: ids.userRoles.driverAUser, userId: ids.users.driverA, role: "USER" },
    { id: ids.userRoles.driverADriver, userId: ids.users.driverA, role: "DRIVER" },
    { id: ids.userRoles.driverACarOwner, userId: ids.users.driverA, role: "CAR_OWNER" },
    { id: ids.userRoles.driverBUser, userId: ids.users.driverB, role: "USER" },
    { id: ids.userRoles.driverBDriver, userId: ids.users.driverB, role: "DRIVER" },
    { id: ids.userRoles.driverBCarOwner, userId: ids.users.driverB, role: "CAR_OWNER" },
    { id: ids.userRoles.riderAUser, userId: ids.users.riderA, role: "USER" },
    { id: ids.userRoles.riderBUser, userId: ids.users.riderB, role: "USER" },
    { id: ids.userRoles.repairOwnerUser, userId: ids.users.repairOwner, role: "USER" },
    { id: ids.userRoles.repairOwnerShop, userId: ids.users.repairOwner, role: "REPAIR_SHOP" },
  ]).onConflictDoNothing();

  await db.insert(cars).values([
    {
      id: ids.cars.driverASedan,
      ownerUserId: ids.users.driverA,
      title: "Toyota Premio 2019 for city rides and rentals",
      slug: "toyota-premio-2019-rahim",
      brand: "Toyota",
      model: "Premio",
      year: 2019,
      registrationNumber: "DHAKA-METRO-21-9087",
      transmission: "Automatic",
      fuelType: "Octane",
      seatCount: 5,
      locationDivision: "Dhaka",
      locationDistrict: "Dhaka",
      locationArea: "Mirpur DOHS",
      dailyRate: "4500.00",
      description: "Well-maintained sedan used for daily rentals and long-distance ride offers.",
    },
    {
      id: ids.cars.driverBSuv,
      ownerUserId: ids.users.driverB,
      title: "Mitsubishi Outlander 2020 for family trips",
      slug: "mitsubishi-outlander-2020-sadia",
      brand: "Mitsubishi",
      model: "Outlander",
      year: 2020,
      registrationNumber: "DHAKA-METRO-22-4412",
      transmission: "Automatic",
      fuelType: "Hybrid",
      seatCount: 7,
      locationDivision: "Dhaka",
      locationDistrict: "Dhaka",
      locationArea: "Uttara Sector 7",
      dailyRate: "7200.00",
      description: "Large SUV appropriate for ride sharing, airport pickups, and rental bookings.",
    },
  ]).onConflictDoNothing();

  await db.insert(carImages).values([
    {
      id: ids.carImages.sedanPrimary,
      carId: ids.cars.driverASedan,
      fileUrl: "https://images.unsplash.com/photo-1550355291-bbee04a92027",
      sortOrder: 0,
    },
    {
      id: ids.carImages.suvPrimary,
      carId: ids.cars.driverBSuv,
      fileUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b",
      sortOrder: 0,
    },
  ]).onConflictDoNothing();

  await db.insert(carAvailability).values([
    {
      id: ids.carAvailability.sedanAvailable,
      carId: ids.cars.driverASedan,
      startDate: "2026-03-22",
      endDate: "2026-03-30",
      status: "AVAILABLE",
      note: "Available for both self-drive rentals and scheduled ride offers.",
    },
    {
      id: ids.carAvailability.suvBlocked,
      carId: ids.cars.driverBSuv,
      startDate: "2026-03-25",
      endDate: "2026-03-26",
      status: "BLOCKED",
      note: "Unavailable during servicing and family use.",
    },
  ]).onConflictDoNothing();

  await db.insert(rentalBookings).values([
    {
      id: ids.rentalBookings.bookingA,
      carId: ids.cars.driverBSuv,
      renterUserId: ids.users.riderB,
      ownerUserId: ids.users.driverB,
      startDate: "2026-03-27",
      endDate: "2026-03-29",
      totalDays: 3,
      dailyRateSnapshot: "7200.00",
      totalAmountEstimate: "21600.00",
      status: "APPROVED",
      pickupNote: "Pickup from Uttara after Asr.",
      approvedAt: new Date("2026-03-20T12:00:00Z"),
    },
  ]).onConflictDoNothing();

  await db.insert(rentalBookingStatusHistory).values([
    {
      id: ids.rentalHistory.pending,
      rentalBookingId: ids.rentalBookings.bookingA,
      status: "PENDING",
      note: "Renter requested a weekend family trip.",
      changedByUserId: ids.users.riderB,
    },
    {
      id: ids.rentalHistory.approved,
      rentalBookingId: ids.rentalBookings.bookingA,
      status: "APPROVED",
      note: "Owner approved after checking availability.",
      changedByUserId: ids.users.driverB,
    },
  ]).onConflictDoNothing();

  await db.insert(rideOffers).values([
    {
      id: ids.rideOffers.dhakaChattogram,
      driverUserId: ids.users.driverA,
      carId: ids.cars.driverASedan,
      title: "Dhaka to Chattogram early morning shared ride",
      rideDate: "2026-03-24",
      departureTime: "07:30:00",
      originDivision: "Dhaka",
      originDistrict: "Dhaka",
      originArea: "Mirpur 10",
      originAddress: "Sony Cinema Hall pickup point, Mirpur 10, Dhaka",
      destinationDivision: "Chattogram",
      destinationDistrict: "Chattogram",
      destinationArea: "GEC Circle",
      destinationAddress: "GEC Circle drop-off point, Chattogram",
      availableSeats: 3,
      basePricePerSeat: "1400.00",
      negotiationAllowed: true,
      note: "One tea break on the highway. Light luggage preferred.",
      status: "OPEN",
    },
    {
      id: ids.rideOffers.rajshahiDhaka,
      driverUserId: ids.users.driverB,
      carId: ids.cars.driverBSuv,
      title: "Rajshahi to Dhaka evening return ride",
      rideDate: "2026-03-26",
      departureTime: "18:00:00",
      originDivision: "Rajshahi",
      originDistrict: "Rajshahi",
      originArea: "Shaheb Bazar",
      originAddress: "Shaheb Bazar Zero Point, Rajshahi",
      destinationDivision: "Dhaka",
      destinationDistrict: "Dhaka",
      destinationArea: "Uttara",
      destinationAddress: "House Building bus stand, Uttara, Dhaka",
      availableSeats: 4,
      basePricePerSeat: "1600.00",
      negotiationAllowed: true,
      note: "Family-friendly SUV with AC and moderate luggage space.",
      status: "OPEN",
    },
  ]).onConflictDoNothing();

  await db.insert(rideBookings).values([
    {
      id: ids.rideBookings.negotiationComplete,
      rideOfferId: ids.rideOffers.dhakaChattogram,
      riderUserId: ids.users.riderA,
      driverUserId: ids.users.driverA,
      requestedRideDate: "2026-03-24",
      seatCount: 1,
      pickupDivision: "Dhaka",
      pickupDistrict: "Dhaka",
      pickupArea: "Farmgate",
      pickupAddress: "Farmgate foot overbridge, Dhaka",
      dropoffDivision: "Chattogram",
      dropoffDistrict: "Chattogram",
      dropoffArea: "Khulshi",
      dropoffAddress: "Khulshi residential area gate 2, Chattogram",
      listedPricePerSeatSnapshot: "1400.00",
      riderInitialOfferTotal: "1200.00",
      latestDriverOfferTotal: "1300.00",
      agreedTotalPrice: "1250.00",
      status: "CONFIRMED",
      riderNote: "Need one medium suitcase space.",
      confirmedAt: new Date("2026-03-20T15:00:00Z"),
    },
    {
      id: ids.rideBookings.awaitingDriver,
      rideOfferId: ids.rideOffers.rajshahiDhaka,
      riderUserId: ids.users.riderB,
      driverUserId: ids.users.driverB,
      requestedRideDate: "2026-03-26",
      seatCount: 2,
      pickupDivision: "Rajshahi",
      pickupDistrict: "Rajshahi",
      pickupArea: "Railgate",
      pickupAddress: "Railgate intersection, Rajshahi",
      dropoffDivision: "Dhaka",
      dropoffDistrict: "Dhaka",
      dropoffArea: "Airport",
      dropoffAddress: "Hazrat Shahjalal International Airport terminal road, Dhaka",
      listedPricePerSeatSnapshot: "1600.00",
      riderInitialOfferTotal: "2800.00",
      status: "PENDING",
      riderNote: "Two passengers, both with cabin luggage.",
    },
  ]).onConflictDoNothing();

  await db.insert(rideBookingNegotiations).values([
    {
      id: ids.rideNegotiations.riderStart,
      rideBookingId: ids.rideBookings.negotiationComplete,
      proposedByUserId: ids.users.riderA,
      actor: "RIDER",
      proposedTotalPrice: "1200.00",
      message: "Can do 1200 if pickup is from Farmgate.",
      status: "PROPOSED",
    },
    {
      id: ids.rideNegotiations.driverCounter,
      rideBookingId: ids.rideBookings.negotiationComplete,
      proposedByUserId: ids.users.driverA,
      actor: "DRIVER",
      proposedTotalPrice: "1300.00",
      message: "1300 works because the route detour is small.",
      status: "PROPOSED",
    },
    {
      id: ids.rideNegotiations.riderAccept,
      rideBookingId: ids.rideBookings.negotiationComplete,
      proposedByUserId: ids.users.riderA,
      actor: "RIDER",
      proposedTotalPrice: "1250.00",
      message: "Accepted at 1250. Please confirm the seat.",
      status: "ACCEPTED",
    },
  ]).onConflictDoNothing();

  await db.insert(rideBookingStatusHistory).values([
    {
      id: ids.rideHistory.bookingPending,
      rideBookingId: ids.rideBookings.negotiationComplete,
      status: "PENDING",
      note: "Booking request submitted by rider.",
      changedByUserId: ids.users.riderA,
    },
    {
      id: ids.rideHistory.bookingNegotiating,
      rideBookingId: ids.rideBookings.negotiationComplete,
      status: "NEGOTIATING",
      note: "Driver and rider started negotiating the final price.",
      changedByUserId: ids.users.driverA,
    },
    {
      id: ids.rideHistory.bookingConfirmed,
      rideBookingId: ids.rideBookings.negotiationComplete,
      status: "CONFIRMED",
      note: "Driver confirmed after accepting the final counter amount.",
      changedByUserId: ids.users.driverA,
    },
    {
      id: ids.rideHistory.awaitingPending,
      rideBookingId: ids.rideBookings.awaitingDriver,
      status: "PENDING",
      note: "Waiting for driver review.",
      changedByUserId: ids.users.riderB,
    },
  ]).onConflictDoNothing();

  await db.insert(repairShops).values([
    {
      id: ids.repairShop.primeGarage,
      ownerUserId: ids.users.repairOwner,
      name: "Prime Garage Dhaka",
      slug: "prime-garage-dhaka",
      email: "support@primegarage.dev",
      phone: "+8801800000001",
      description: "Trusted repair shop for diagnostics, electrical work, and scheduled maintenance.",
      division: "Dhaka",
      district: "Dhaka",
      area: "Tejgaon",
      addressLine: "120 Tejgaon Industrial Area, Dhaka",
      verificationStatus: "VERIFIED",
      verificationNote: "Verified by admin after document review.",
      isActive: true,
    },
  ]).onConflictDoNothing();

  await db.insert(repairShopImages).values([
    {
      id: ids.repairShopImages.storefront,
      repairShopId: ids.repairShop.primeGarage,
      fileUrl: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c",
      sortOrder: 0,
    },
  ]).onConflictDoNothing();

  await db.insert(repairServices).values([
    {
      id: ids.repairService.diagnostics,
      repairShopId: ids.repairShop.primeGarage,
      name: "Engine Diagnostics",
      slug: "engine-diagnostics",
      description: "Full engine scan with diagnostic report and issue estimate.",
      basePriceEstimate: "2500.00",
      estimatedDurationHours: 3,
      isActive: true,
    },
  ]).onConflictDoNothing();

  await db.insert(repairShopSchedules).values([
    {
      id: ids.repairSchedule.monday,
      repairShopId: ids.repairShop.primeGarage,
      dayOfWeek: 1,
      openTime: "09:00:00",
      closeTime: "18:00:00",
      isClosed: false,
    },
  ]).onConflictDoNothing();

  await db.insert(repairBookings).values([
    {
      id: ids.repairBooking.bookingA,
      repairShopId: ids.repairShop.primeGarage,
      serviceId: ids.repairService.diagnostics,
      customerUserId: ids.users.riderA,
      vehicleName: "Toyota Premio 2019",
      vehicleRegistrationNumber: "DHAKA-METRO-21-9087",
      requestedDate: "2026-03-28",
      requestedTime: "10:00:00",
      customerProblemNote: "Check engine light has been on for two days.",
      estimatedPrice: "2800.00",
      status: "IN_PROGRESS",
      approvedAt: new Date("2026-03-20T10:30:00Z"),
    },
  ]).onConflictDoNothing();

  await db.insert(repairStatusHistory).values([
    {
      id: ids.repairStatus.confirmed,
      repairBookingId: ids.repairBooking.bookingA,
      stage: "BOOKING_CONFIRMED",
      customNote: "Diagnostic slot confirmed for Saturday morning.",
      changedByUserId: ids.users.repairOwner,
    },
    {
      id: ids.repairStatus.inspection,
      repairBookingId: ids.repairBooking.bookingA,
      stage: "INSPECTION_COMPLETED",
      customNote: "Sensor issue found. Replacement advised.",
      estimateRevision: "3200.00",
      changedByUserId: ids.users.repairOwner,
    },
  ]).onConflictDoNothing();

  await db.insert(repairBookingNotes).values([
    {
      id: ids.repairNote.noteA,
      repairBookingId: ids.repairBooking.bookingA,
      note: "Customer requested a cost estimate before any part replacement.",
      createdByUserId: ids.users.repairOwner,
    },
  ]).onConflictDoNothing();

  await db.insert(notifications).values([
    {
      id: ids.notifications.rideConfirmed,
      userId: ids.users.riderA,
      type: "RIDE_BOOKING_CONFIRMED",
      title: "Ride booking confirmed",
      message: "Your Dhaka to Chattogram ride has been confirmed at BDT 1250.",
      entityType: "ride_booking",
      entityId: ids.rideBookings.negotiationComplete,
      isRead: false,
    },
    {
      id: ids.notifications.repairUpdate,
      userId: ids.users.riderA,
      type: "REPAIR_STATUS_UPDATED",
      title: "Repair inspection completed",
      message: "Prime Garage updated your booking with a revised estimate.",
      entityType: "repair_booking",
      entityId: ids.repairBooking.bookingA,
      isRead: false,
    },
  ]).onConflictDoNothing();

  await db.insert(adminVerifications).values([
    {
      id: ids.adminVerification.repairShopVerified,
      entityType: "repair_shop",
      entityId: ids.repairShop.primeGarage,
      status: "VERIFIED",
      note: "All trade license and contact documents matched.",
      reviewedByUserId: ids.users.admin,
    },
  ]).onConflictDoNothing();

  await db.insert(emailLogs).values([
    {
      id: ids.emailLog.rideConfirmed,
      userId: ids.users.riderA,
      email: "nafis.rider@carrentrepair.dev",
      templateKey: "ride-booking-confirmed",
      status: "SENT",
      providerMessageId: "seeded-message-ride-confirmed",
    },
  ]).onConflictDoNothing();

  console.log("Dummy data seeded for users, cars, rides, rentals, repairs, and notifications.");
}

main()
  .catch((error) => {
    console.error("Failed to seed database.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await getPool().end();
  });
