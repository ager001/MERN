const {connectDB, mongoose} = require('./db');
const {User} = require('./models/User');
const {Task} = require('./models/Tasks');


async function main() {
    await connectDB();
    await User.deleteMany({});
    await Task.deleteMany({});

    const users = await User.insertMany([
        {name: 'Alice', email:"alice@gmail.com"}, 
        {name: 'Bob', email:"bob@gmail.com"}     ]);

     await Task.insertMany([
        {title: 'Task 1', status: 'todo', owner: users[0]._id},
        {title: 'Task 2', status: 'in-progress', owner: users[0]._id},
        {title: 'Task 3', status: 'done', owner: users[1]._id}
     ]);
        console.log('Database seeded');
        await mongoose.disconnect();

    }
    main();