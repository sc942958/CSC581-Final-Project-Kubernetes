const mongoose = require('mongoose');

const MONGO_HOSTNAME = 'mongodb-service';
const MONGO_PORT = '27017';

const url = `mongodb://${MONGO_HOSTNAME}:${MONGO_PORT}`;

mongoose.connect(url);