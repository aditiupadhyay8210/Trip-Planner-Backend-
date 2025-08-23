import mongoose from "mongoose";

export interface ITripPlan extends Document {
	title: string;
	destination: string;
	days: number;
	budget: number;
}

const tripPlanSchema = new mongoose.Schema(
	{
		title: String,
		destination: String,
		days: Number,
		budget: Number,
	},
	{ timestamps: true }
);

export const TripPlan = mongoose.model("TripPlan", tripPlanSchema);
