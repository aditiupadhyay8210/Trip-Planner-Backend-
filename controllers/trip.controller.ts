import { FastifyReply, FastifyRequest } from "fastify";
import { ITripPlan } from "../models/TripPlan";
import { TripService } from "../services/trip.service";
import { TripFactory } from "../factories/trip.factory";

export class TripController {
	public tripService: TripService;

	constructor() {
		this.tripService = new TripService()
	}

	public CreateTrip = async (req: FastifyRequest<{ Body: ITripPlan }>, reply: FastifyReply): Promise<TripFactory> => {
		const createdTrip = await this.tripService.CreateTrip(req, reply);

		return createdTrip;
	}

	public GetTrips = async (
		req: FastifyRequest<{ Querystring: { page?: number; limit?: number; title?: string } }>,
		reply: FastifyReply
	): Promise<ITripPlan[]> => {
		const trips = await this.tripService.GetTrips(req, reply);

		return trips;
	};

	public GetTrip = async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply): Promise<TripFactory> => {
		const trip = await this.tripService.GetTrip(req);

		return trip;
	}

	public UpdateTrip = async (req: FastifyRequest<{ Params: { id: string }; Body: ITripPlan }>, reply: FastifyReply): Promise<ITripPlan> => {
		try {
			const updatedTrip = await this.tripService.UpdateTrip(req, reply);
			return updatedTrip;
		} catch (error) {
			throw error;
		}
	}
};
