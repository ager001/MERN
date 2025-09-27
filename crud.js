const {connectDB, mongoose} = require('./db');
const {User} = require('./models/User');
const {Task} = require('./models/Tasks');

async function main() {
    await connectDB();
    
    // Create a new user
    const newUser = new User({name: 'Charlie', email: "charle435@gmail.com"});
    console.log("Created", newUser);

    //read all users
    const users = await User.find().select("name email");
    console.log("All users:", users);

    // Update a user
    await User.updateOne({name: 'Alice'}, {role: 'admin'});
    console.log("Updated Alice's role to admin");

    //aggregation example: Get user with their tasks
   const byStatus = await Task.aggregate([
         {$group:{_id: "$status", count: {$sum: 1} } }
   ]);
   console.log("Tasks by status:", byStatus);    
       await mongoose.disconnect();  

}
main();