import mongoose, { RootFilterQuery } from "mongoose";

export class BaseRepository<T> {
    private model: any

    constructor(model: any) {
        this.model = model;
    }

    public async create(data: Partial<T>): Promise<T> {
        const doc = new this.model(data);
        const savedDoc = await doc.save();
        return savedDoc;
    }

    public async count(filter: RootFilterQuery<any>): Promise<number> {
        const totalCount = await this.model.countDocuments(filter);
        return totalCount;
    }

    public async findWithPagination(filter, skip: number, limit: number) {
        const trips = await this.model.find(filter)
            .skip(skip)
            .limit(limit).sort({ createdAt: -1 });
        return trips;
    }

    public async update(id: string, data: Partial<T>) {
        const updatedDoc = await this.model.findByIdAndUpdate(id, { $set: data }, { new: true })
        return updatedDoc;
    }

    public async findById(id: string): Promise<T> {
        const model = await this.model.find({_id: new mongoose.Types.ObjectId(id)});
        return model[0];
    }
}
