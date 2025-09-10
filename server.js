/*import { createServer } from 'node:http';
const server = createServer((request, response) => {
    response.write("hello world");
    console.log("oi");
    return response.end();
});
server.listen(3000);*/

import {fastify} from 'fastify';
import { databaseMemory } from './database-memory.js';

const server = fastify();
const db = new databaseMemory();


server.post('/videos', (request, reply) => {

    const {title, description, duration} = request.body;
    
    db.create({
        title,
        description,
        duration})

        console.log(db.list());

        return reply.status(201).send();
});

server.get('/videos', (request) => {
    const search = request.query.search;

    const videos = db.list(search);

    return videos;
});


server.put('/videos/:id', (request, reply) => {
    const videoId = request.params.id;
    const {title, description, duration} = request.body;

    db.update(videoId, {
        title,
        description,
        duration
    });

    return reply.status(204).send();
});

server.delete('/videos/:id', (request, reply) => {
    const videoId = request.params.id;

    db.delete(videoId);
    return reply.status(204).send();
});



server.listen({port: 3000});
 