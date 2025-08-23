import { TripRepository } from "../repository/trip.Repository";
import { TripFactory } from "../factories/trip.factory";

describe("TripRepository - GetTrips", () => {
    let repository: TripRepository;

    beforeEach(() => {
        repository = new TripRepository();

        repository.findWithPagination = jest.fn().mockResolvedValue([
            { title: "Trip 1", destination: "Paris", days: 5, budget: 5000 },
            { title: "Trip 2", destination: "London", days: 7, budget: 7000 }
        ]);

        repository.count = jest.fn().mockResolvedValue(2);

        jest.spyOn(TripFactory, "fromEntity").mockImplementation((trip) => trip);
    });

    it("should return paginated trips with computed data", async () => {
        const query = { page: 1, limit: 10, title: "" };

        const result = await repository.GetTrips(query);

        expect(repository.findWithPagination).toHaveBeenCalledWith({}, 0, 10);
        expect(repository.count).toHaveBeenCalledWith({});
        expect(result).toEqual({
            data: [
                { title: "Trip 1", destination: "Paris", days: 5, budget: 5000 },
                { title: "Trip 2", destination: "London", days: 7, budget: 7000 }
            ],
            pagination: {
                total: 2,
                page: 1,
                limit: 10,
                totalPages: 1,
            }
        });
    });

    it("should apply title filter when provided", async () => {
        const query = { page: 1, limit: 10, title: "Trip 1" };

        await repository.GetTrips(query);

        expect(repository.findWithPagination).toHaveBeenCalledWith(
            { title: { $regex: "Trip 1", $options: "i" } },
            0,
            10
        );
        expect(repository.count).toHaveBeenCalledWith({ title: { $regex: "Trip 1", $options: "i" } });
    });

    it("should handle empty results", async () => {
        (repository.findWithPagination as jest.Mock).mockResolvedValueOnce([]);
        (repository.count as jest.Mock).mockResolvedValueOnce(0);

        const query = { page: 1, limit: 10, title: "" };
        const result = await repository.GetTrips(query);

        expect(result).toEqual({
            data: [],
            pagination: {
                total: 0,
                page: 1,
                limit: 10,
                totalPages: 0,
            }
        });
    });
});
