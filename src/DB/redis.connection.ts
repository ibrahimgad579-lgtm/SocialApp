
import { RedisClientType, createClient } from "redis"

export class ReisService {
   
    private readonly redis_client: RedisClientType

    constructor() { 
        this.redis_client = createClient({
            url: "rediss://default:gQAAAAAAA6qHAAIgcDI0MDE0NzU5ODdjMjE0MGRjOTY1MDBiOTI3MmIyNTlmNQ@living-adder-240263.upstash.io:6379"
        });
        this.handelEvent()
    }

    handelEvent() {
        this.redis_client.on("error",(error)=>{
            console.log(`Redis error : ${error.message}`)
        })
    }

    async  connect() {
       
             this.redis_client.connect();
            console.log('Redis connected successfully');
        
        }
    
 setValue = async ({ key, value, ttl } : {key: string, value: string, ttl: number}) => {
    try {
        value = typeof value == "string" ? value : JSON.stringify(value);

        ttl ?
             await this.redis_client.set(key, value, { EX: ttl })
            : await this.redis_client.set(key, value);
    } catch (error) {
        console.log(error, "redis setValue failed");
    }
};

 update = async ({ key, value, ttl } : {key: string, value: string, ttl: number}) => {
    try {
        if (!await this.redis_client.exists(key))return 0;
         await this.redis_client.set(key, value, { EX: ttl })
            
    } catch (error) {
        console.log(error, "\nredis update failed");
    }
};

 getValue = async (key: string)=>{
    try {
        try {
            return JSON.parse(await this.redis_client.get(key) as string);
        } catch (error) {
            return await this.redis_client.get(key);
        }
            
    } catch (error) {
        console.log(error, "\nredis getValue failed");
    }

};
 ttl = async (key: string)=>{
    try {
      await this.redis_client.ttl(key)
            
    } catch (error) {
        console.log(error, "\nredis ttl failed");
    }
};

 exists = async (key: string)=>{
    try {
      await this.redis_client.exists(key)
            
    } catch (error) {
        console.log(error, "\nredis exists failed");
    }
};
 expire = async ({ key, ttl } : {key: string, ttl: number})=>{
    try {
      await this.redis_client.expire(key,ttl)
            
    } catch (error) {
        console.log(error, "\nredis expire failed");
    }
};
 deleteKey = async (key: string)=>{
    try {
      if(!key?.length ) return 0 
      await this.redis_client.del(key)
            
    } catch (error) {
        console.log(error, "\nredis deleteKey failed");
    }
};

keys = async (pattern: string) => {
    try {
        return await this.redis_client.keys(`${pattern}*`);
    } catch (error) {
        console.log(error, "\n fail to del redis");
    }
};

incr = async (key: string) => {
    try {
        return await this.redis_client.incr(key);
    } catch (error) {
        console.log(error, "\n fail to incr redis");
    }
}




    
}

export default new ReisService()
