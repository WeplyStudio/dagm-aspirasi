import { MongoClient, Collection, Document } from 'mongodb';

const uri = process.env.MONGODB_URI || "mongodb+srv://hahahalucukokrek:Z5ImxXzsGeS4QkJF@cluster0.u4gea61.mongodb.net/80Fest";

if (!uri) {
  throw new Error('MongoDB URI is not defined. Please add it to your .env file');
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  let globalWithMongo = global as typeof global & {
    _mongoClientPromise?: Promise<MongoClient>;
  };

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri);
    globalWithMongo._mongoClientPromise = client.connect();
  }
  clientPromise = globalWithMongo._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri);
  clientPromise = client.connect();
}


export async function getDb() {
    const client = await clientPromise;
    return client.db();
}

export async function getSettingsCollection(): Promise<Collection<Document>> {
    const db = await getDb();
    return db.collection('settings');
}

export async function getAspirationsCollection(): Promise<Collection<Document>> {
    const db = await getDb();
    return db.collection('aspirations');
}
