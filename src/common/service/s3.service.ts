/* import { PutObjectCommand, S3Client, ObjectCannedACL, GetObjectCommand, DeleteObjectCommand, ListObjectsCommand } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { StoreEnum} from "../enum/multer.enum";
import { Upload } from "@aws-sdk/lib-storage";

  
  
  export class S3Service {
  
    private readonly client: S3Client;
  
    constructor() {
      this.client = new S3Client(/* {
        region: ,
        credentials: {
          accessKeyId: 
          secretAccessKey: 
        }
      } );
    }
  
    async uploadFile({
      ACL = ObjectCannedACL.private,
      path = "general",
      file,
      store_type = StoreEnum.memory
    }: {
      ACL?: ObjectCannedACL,
      path?: string,
      file: Express.Multer.File,
      store_type?: StoreEnum
    }) {
  
      const command = new PutObjectCommand({
        Bucket: AWS_BUCKET_NAME,
        ACL,
        Key: `social_media_app/${path}/${randomUUID()}__${file.originalname}`,
        Body: store_type === StoreEnum.memory
          ? file.buffer
          : createReadStream(file.path),
        ContentType: file.mimetype
      });
  
      await this.client.send(command);
  
      return command.input.Key;
    }
  
    async uploadLargeFile({
        ACL = ObjectCannedACL.private,
        path = "general",
        file,
        store_type = StoreEnum.disk
      }: {
        ACL?: ObjectCannedACL,
        path?: string,
        file: Express.Multer.File,
        store_type?: StoreEnum
      }) {
    
        const command = new Upload({
       client : this.client,
       params:{
        Bucket: AWS_BUCKET_NAME,
        ACL,
        Key: `social_media_app/${path}/${randomUUID()}__${file.originalname}`,
        Body: store_type === StoreEnum.memory? file.buffer: createReadStream(file.path),
        ContentType: file.mimetype
       }
        });
        
        const result = await command.done()
        return result.Key
      }

      async uploadFiles({
        ACL = ObjectCannedACL.private,
        path = "general",
        files,
        store_type = StoreEnum.disk,
        isLaege = false,
      }: {
        ACL?: ObjectCannedACL,
        path?: string,
        files: Express.Multer.File[],
        store_type?: StoreEnum,
        isLaege?:boolean
      }) {
    
        let keys
        if(isLaege){
            keys= await Promise.all(files.map((file)=>{
                return this.uploadLargeFile({ACL,path,file,store_type})
            }))
        }else{
            keys= await Promise.all(files.map((file)=>{
                return this.uploadFile({ACL,path,file,store_type})
            }))
        }
        return keys
    }
    async getFile(Key:string){
        const command = new GetObjectCommand({
            Key,
            Bucket: AWS_BUCKET_NAME,
        })
        return await this.client.send(command)
    }

    async deleteFile(Key:string){
        const command = new DeleteObjectCommand({
            Key,
            Bucket: AWS_BUCKET_NAME,
        })
        return await this.client.send(command)
    }
    async deleteFolder(folderName: string) {
        const { Contents } = await this.getFiles(folderName);
    
        const mappedData = Contents?.map((k) => {
            return k.Key;
        }) 
        return await this.deleteFiles(mappedData as string[]);
    }

    async getFiles(folderName:string){
        const command = new ListObjectsCommand({
            Prefix: `social_app/${folderName}`,
            Bucket: AWS_BUCKET_NAME,
        })
        return await this.client.send(command)
    }
    async createPreSignedUrl({
        path,
        ContentType,
        fileName
        expiresIn = 60
      }: {
        path: string,
        ContentType: string,
        fileName: string,
        expiresIn?:number
      }) {
        const Key = `social_media_app/${path}/${randomUUID()}__${fileName}`;
      
        const command = new PutObjectCommand({
          Bucket: AWS_BUCKET_NAME,
          Key,
          ContentType
        });
      
        const url = await getSignedUrl(this.client, command, { expiresIn: 60 * 5});
        return { url, Key };
      }
        
      async getPreSignedUrl({
        Key,
        expiresIn = 60
      }: {
        Key: string,
        expiresIn?:number
      }) {
        const command = new GetObjectCommand({
            Key,
            Bucket: AWS_BUCKET_NAME,
        })
      
        const url = await getSignedUrl(this.client, command, { expiresIn: 60 * 5});
        return url
      }
  } */