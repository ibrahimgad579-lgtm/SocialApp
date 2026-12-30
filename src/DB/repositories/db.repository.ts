import { Model, PopulateOptions, ProjectionType, QueryFilter, QueryOptions, UpdateQuery } from "mongoose";



export abstract class DBRepository<T> {

    constructor(public readonly model:Model<T>) { }
    
 create = async(data: Partial<T>) => {
    return await this.model.create([data])
};
findOne = async ({
   filter,
   options = {},
   projection
}: {
   filter: QueryFilter<T>,
   options?: QueryOptions<T>,
   projection?: ProjectionType<T>
}) => {
   return await this.model.findOne(filter, projection, options);
};
 find = async ({  filter, options = {} } : {
    filter: QueryFilter<T>,
    options?:QueryOptions<T>,
 }) => {
    let data = this.model.find(filter);

    if (options?.limit) data.limit(options?.limit);
    if (options?.skip) data.skip(options?.skip);
    if (options?.sort) data.sort(options?.sort);
    if (options?.populate) data.populate(options?.populate as PopulateOptions);

    return data.exec();
};
 findById = async({id,options={}}:{
    id: any,
    options?:QueryOptions<T>,
 })=>{
    return await this.model.findById(id,options)
};
 findByIdAndUpdate = async({id,update,options={}}:{
    id: any,
    options:QueryOptions<T>,
    update:Partial<T>
 })=>{
    return await this.model.findByIdAndUpdate(id,update,{new:true,runValidators:true,...options})
};
findOneAndUpdate = async ({
   filter,
   update,
   options = {}
}: {
   filter: QueryFilter<T>,
   options?: QueryOptions<T>,
   update: UpdateQuery<T>
}) => {
   return await this.model.findOneAndUpdate(
       filter,
       update,
       { new: true, runValidators: true, ...options }
   );
};
 deleteMany = async ({filter}:{
    filter: QueryFilter<T>,
 })=>{
    return await this.model.deleteMany(filter)
 };
 paginate = async ({
   page = 1,
   limit = 2,
   populate,
   sort,
   search
}: {
   page?: number | string ,
   limit?: number | string ,
   populate?: any;
   sort?: any;
   search?: QueryFilter<T>
}) => {

   page = Number(page) || 1;
   limit = Number(limit) || 2;

   if (page < 0) page = 1;
   if (limit < 0) limit = 2;

   const skip = (page - 1) * limit;

   const [data, totalDoc] = await Promise.all([
       this.model.find({ ...(search ?? {}) })
           .limit(limit)
           .skip(skip)
           .populate(populate)
           .sort(sort),

       this.model.countDocuments({ ...(search ?? {}) })
   ]);

   const totalPages = Math.ceil(totalDoc / limit);
   return{
      meta:{
         currentPage: page,
         totalPages,
         totalDoc,
         limit
      },
      data
   }
};

}