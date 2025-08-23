import { FastifyReply, FastifyRequest } from "fastify";
import { ResultErrorCodes } from "../utils/result-error-code";
import { ITripPlan } from "../models/TripPlan";
import { TripRepository } from "../repository/trip.Repository";
import { TripFactory } from "../factories/trip.factory";

export class TripService {
    public tripRepository: TripRepository;

    constructor() {
        this.tripRepository = new TripRepository()
    }

    public CreateTrip = async (req: FastifyRequest<{ Body: ITripPlan }>, reply: FastifyReply): Promise<TripFactory> => {
        try {
            this.validateTripFields(req.body, reply)
            const { title, destination, days, budget } = req.body;
            const createdTrip = await this.tripRepository.CreateTrip({ title, destination, days, budget });
            return TripFactory.fromEntity(createdTrip);
            return { name: "dd" } as any
        } catch (error) {
            throw error;
        }
    }

    public GetTrips = async (req: FastifyRequest<{ Querystring: { page?: number; limit?: number; title?: string } }>, reply: FastifyReply): Promise<ITripPlan[]> => {
        try {
            const trips = await this.tripRepository.GetTrips(req.query);
            return reply.send(trips);
        } catch (error) {
            throw error;
        }
    }

    public GetTrip = async (req: FastifyRequest<{ Params: { id: string } }>): Promise<TripFactory> => {
        try {
            const { id } = req.params;
            const trip = await this.tripRepository.GetTrip(id)
            console.warn("trip", trip)

            const tripDataToSend = TripFactory.fromEntity(trip);
            return tripDataToSend;
        } catch (error) {
            throw error;
        }
    }

    public UpdateTrip = async (req: FastifyRequest<{ Params: { id: string }; Body: ITripPlan }>, reply: FastifyReply) => {
        try {
            const { id } = req.params;
            this.validateTripFields(req.body, reply)
            const tripData = req.body;

            const data = await this.tripRepository.UpdateTrip(id, tripData);

            return reply.send(data);
        } catch (error) {
            throw error;
        }
    };

    private validateTripFields(body: ITripPlan, reply: FastifyReply) {
        const fieldValidations: { field: keyof ITripPlan; errorMsg: string; min?: number }[] = [
            { field: "title", errorMsg: ResultErrorCodes.TitleIsRequired },
            { field: "destination", errorMsg: ResultErrorCodes.DestinationIsRequired },
            { field: "days", errorMsg: ResultErrorCodes.DaysIsRequired, min: 0 },
            { field: "budget", errorMsg: ResultErrorCodes.BudgetIsRequired, min: 0 },
        ];

        for (const { field, errorMsg, min } of fieldValidations) {
            const value = body[field];

            if (value === undefined || value === null || value === "") {
                return reply.status(400).send(errorMsg);
            }

            if (min !== undefined && typeof value === "number" && value < min) {
                const minError = field === "days"
                    ? ResultErrorCodes.DaysCannotBeLessThanZero
                    : ResultErrorCodes.BudgetCannotBeLessThanZero;
                return reply.status(400).send(minError);
            }
        }
    }

}