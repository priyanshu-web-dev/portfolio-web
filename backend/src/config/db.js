// import mongoose from "mongoose"

// const connectDB  = async() =>{
//   try{
//       await mongoose.connect(process.env.MONGO_URL)
//        console.log("database have connected")
//   }
//   catch(error){
//     console.error(error.message)
//   }
// }

// export default connectDB




// import mongoose from "mongoose";

// let cached = global.mongoose;

// if (!cached) {
//   cached = global.mongoose = {
//     conn: null,
//     promise: null,
//   };
// }

// const connectDB = async () => {
//   if (cached.conn) {
//     return cached.conn;
//   }

//   if (!cached.promise) {
//     cached.promise = mongoose.connect(
//       process.env.MONGO_URL
//     );
//     console.log("database have sucessfully connected")
//   }

//   try {
//     cached.conn = await cached.promise;
//   } catch (error) {
//     cached.promise = null;
//     throw error;
//   }

//   return cached.conn;
// };

// export default connectDB;


import mongoose from "mongoose";

let promise;

 const connectDB = () => {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  if (!promise) {
    promise = mongoose.connect(process.env.MONGO_URL).catch((err) => {
      promise = null;
      throw err;
    });
  }
  return promise;
};

export default connectDB