import { ITripPlan } from "../models/TripPlan";
import { TripService } from "../services/trip.service";
import { FastifyRequest, FastifyReply } from "fastify";
import * as TripRepoModule from "../repository/trip.Repository";

jest.mock("../repository/trip.Repository");

describe("TripService - GetTrips", () => {
    let service: TripService;
    let mockGetTrips: jest.Mock;
    let mockReply: Partial<FastifyReply>;

    beforeEach(() => {
        mockGetTrips = jest.fn().mockResolvedValue([{ title: "Trip 1" }, { title: "Trip 2" }]);

        (TripRepoModule.TripRepository as jest.Mock).mockImplementation(() => ({
            GetTrips: mockGetTrips,
        }));

        service = new TripService();

        mockReply = {
            send: jest.fn().mockImplementation((data) => data),
        };
    });

    it("should return trips from TripRepository and call reply.send", async () => {
        const req: Partial<FastifyRequest> = {
            query: { page: 1, limit: 10, title: "" },
        };

        const result = await service.GetTrips(
            req as FastifyRequest<{ Body: ITripPlan }>,
            mockReply as FastifyReply
        );

        expect(mockGetTrips).toHaveBeenCalledWith(req.query);
        expect(mockReply.send).toHaveBeenCalledWith([{ title: "Trip 1" }, { title: "Trip 2" }]);
        expect(result).toEqual([{ title: "Trip 1" }, { title: "Trip 2" }]);
    });

    it("should throw error when repository fails", async () => {
        mockGetTrips.mockRejectedValueOnce(new Error("DB error"));

        const req: Partial<FastifyRequest> = {
            query: { page: 1, limit: 10, title: "" },
        };

        await expect(
            service.GetTrips(req as FastifyRequest<{ Body: ITripPlan }>, mockReply as FastifyReply)
        ).rejects.toThrow("DB error");
    });
});
