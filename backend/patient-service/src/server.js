const express=require('express');const app=express();app.get('/health',(_,r)=>r.json({service:'patient-service',status:'ok'}));app.listen(process.env.PORT||8106);
