import { FastifyReply, FastifyRequest } from "fastify";
import { TripController } from "../controllers/trip.controller";
import { TripService } from "../services/trip.service";

jest.mock("../services/trip.service");

describe("TripController", () => {
    let controller: TripController;
    let mockGetTrips: jest.Mock;

    beforeEach(() => {
        mockGetTrips = jest.fn().mockResolvedValue([{ title: "Trip 1" }]);
        // @ts-ignore
        TripService.mockImplementation(() => ({
            GetTrips: mockGetTrips
        }));

        controller = new TripController();
    });

    describe("GetTrips", () => {
        it("should return trips from TripService", async () => {
            const req = { query: { page: 1 } } as FastifyRequest<{ Querystring: { page?: number; limit?: number; title?: string } }>;
            const reply = {} as FastifyReply;

            const trips = await controller.GetTrips(req, reply);

            expect(mockGetTrips).toHaveBeenCalledWith(req, reply);
            expect(trips).toEqual([{ title: "Trip 1" }]);
        });
    })
});
