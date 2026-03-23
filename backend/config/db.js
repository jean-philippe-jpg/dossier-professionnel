const {MongoClient} = require('mongodb');

//const MONGO_URI = process.env.MONGO_URI ;
const client = new MongoClient("mongodb+srv://admin:admin@cluster0.n6vshzk.mongodb.net/?retryWrites=true&w=majority");

async function connexion() {


    try {
            await client.connect();
            console.log('connexion établie');

    } catch (e){

        console.error(" erreur de connexion à MongoDB:", e)


    }
}

connexion();
