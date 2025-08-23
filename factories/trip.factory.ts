export class TripFactory {
  title: string;
  destination: string;
  days: number;
  budget: number;
  id: string;
  createdAt: string;

  constructor({ title, destination, days, budget, id, createdAt }) {
    this.title = title;
    this.destination = destination;
    this.days = days;
    this.budget = budget;
    this.id = id;
    this.createdAt = createdAt;
  }

  public static fromEntity(trip: any): TripFactory {
    return new TripFactory(trip);
  }
}
