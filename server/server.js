import express from 'express';
import 'dotenv/config';
import { start, stop, state } from './claimer.js';

const app=express();
app.use(express.json());
app.use(express.static('public'));

app.get('/api/status',(_,r)=>r.json({running:state.running,log:state.log,config:state.config}));
app.post('/api/config',(q,r)=>{Object.assign(state.config,q.body);r.json({ok:1});});
app.post('/api/start',(_,r)=>{start();r.json({ok:1});});
app.post('/api/stop',(_,r)=>{stop();r.json({ok:1});});

app.listen(process.env.PORT||3000,()=>console.log('http://localhost:3000'));
