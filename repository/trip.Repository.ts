import { BaseRepository } from "./base.repository"
import { ITripPlan, TripPlan } from "../models/TripPlan";
import { TripFactory } from "../factories/trip.factory";
import { IPaginatedTripResponse } from "../utils/utils";

export class TripRepository extends BaseRepository<ITripPlan> {

    constructor() {
        super(TripPlan)
    }

    public async CreateTrip(data: Partial<ITripPlan>): Promise<ITripPlan> {
        return this.create(data);
    }

    public async GetTrips(query): Promise<IPaginatedTripResponse> {
        const { page = 1, limit = 10, title } = query;
        const skip = (page - 1) * limit;

        const searchCondition = title
            ? { title: { $regex: title, $options: "i" } }
            : {};

        const [trips, total] = await Promise.all([this.findWithPagination(searchCondition, skip, limit), this.count(searchCondition)]);
        const computedTrips = trips.map((trip) => TripFactory.fromEntity(trip))
        return {
            data: computedTrips,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        }
    }

    public async UpdateTrip(id: string, data: ITripPlan) {
        const updatedTrip = await this.update(id, data);
        return updatedTrip
    }

    public async GetTrip(id: string): Promise<ITripPlan> {
        const trip = await this.findById(id);
        return trip;
    }
}