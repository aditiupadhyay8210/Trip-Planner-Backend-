import { TripController } from "../controllers/trip.controller";
import { HttpMethod, IRoute } from "../utils/utils";

export class Routes {
	public tripController: TripController;
	public routes: IRoute[] = [];

	constructor() {
		this.tripController = new TripController()
		this.routes = [
			{
				method: HttpMethod.POST,
				url: '/api/trips',
				handler: this.tripController.CreateTrip
			},
			{
				method: HttpMethod.GET,
				url: '/api/trips',
				handler: this.tripController.GetTrips
			},
			{
				method: HttpMethod.PUT,
				url: '/api/trips/:id',
				handler: this.tripController.UpdateTrip
			},
			{
				method: HttpMethod.GET,
				url: '/api/trips/:id',
				handler: this.tripController.GetTrip
			}
		];
	}
}
