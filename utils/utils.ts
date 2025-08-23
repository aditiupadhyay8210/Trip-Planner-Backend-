import { FastifyReply, FastifyRequest } from "fastify";
import { TripFactory } from "../factories/trip.factory";

export enum HttpMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT"
}

export interface IPaginatedTripResponse {
    data: TripFactory
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number
    }
}

export interface IRoute {
    method: HttpMethod,
    url: string,
    handler: (req: FastifyRequest, reply: FastifyReply)=> void
}